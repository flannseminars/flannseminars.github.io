const view = document.querySelector('#view');
const params = new URLSearchParams(location.search);
const fromDisk = location.protocol === 'file:';
const monthFormat = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' });

function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
}

function archiveUrl(date, query) {
    const url = new URL('papers.html', location.href);
    if (date) url.searchParams.set('date', date);
    if (query) url.searchParams.set('q', query);
    return url;
}

function monthName(yearMonth) {
    return monthFormat.format(new Date(yearMonth + '-01T00:00:00Z'));
}

function countLabel(count) {
    return count + (count === 1 ? ' paper' : ' papers');
}

function normalizeText(text) {
    return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
}

function archiveIndex(papers) {
    const years = new Map();
    for (const paper of papers) {
        const month = paper.published.slice(0, 7);
        const year = month.slice(0, 4);
        if (!years.has(year)) years.set(year, new Set());
        years.get(year).add(month);
    }
    return years;
}

function renderDateLinks(container, years, selected, query) {
    function link(date, label) {
        const anchor = element('a', label, 'date-link');
        anchor.href = archiveUrl(date, query);
        if (date === selected) anchor.setAttribute('aria-current', 'page');
        return anchor;
    }
    const yearLinks = element('div', '', 'date-links');
    yearLinks.append(element('strong', 'Year'), link('', 'All papers'));
    for (const year of years.keys()) yearLinks.append(link(year, year));
    container.replaceChildren(yearLinks);
    if (selected) {
        const monthLinks = element('div', '', 'date-links');
        monthLinks.append(element('strong', 'Month'));
        for (const month of years.get(selected.slice(0, 4))) monthLinks.append(link(month, monthName(month)));
        container.append(monthLinks);
    }
}

function paperRow(paper, commentCount) {
    const item = element('li', '', 'paper-row');
    const title = element('a', paper.title, 'paper-title');
    title.href = '?paper=' + encodeURIComponent(paper.id);
    item.append(title);
    if (commentCount !== undefined) {
        const count = element('span', '', 'paper-comment-count');
        if (commentCount) {
            count.textContent = ' · ' + commentCount + (commentCount === 1 ? ' comment' : ' comments');
        } else {
            // An empty thread is an invitation: a first comment stands out.
            const first = element('a', 'be the first to comment');
            first.href = title.href + '#add-comment';
            count.append(' · No comments yet, ', first);
        }
        item.append(count);
    }
    return item;
}

function renderResults(container, papers, date, query, community) {
    container.replaceChildren();
    if (!papers.length) {
        container.append(element('h2', 'No papers found', 'empty-heading'));
        if (date || query) {
            const reset = element('a', 'View all papers', 'text-link');
            reset.href = 'papers.html';
            container.append(reset);
        }
        return;
    }
    let year;
    let month;
    let yearSection;
    let monthList;
    for (const paper of papers) {
        const paperYear = paper.published.slice(0, 4);
        const paperMonth = paper.published.slice(0, 7);
        if (year !== paperYear) {
            year = paperYear;
            yearSection = element('section', '', 'year-section');
            yearSection.append(element('h2', year, 'year-heading'));
            container.append(yearSection);
        }
        if (month !== paperMonth) {
            month = paperMonth;
            monthList = element('ul', '', 'paper-list');
            yearSection.append(element('h3', monthName(month), 'month-heading'), monthList);
        }
        monthList.append(paperRow(paper, community?.papers[paper.id]));
    }
}

function renderArchive(papers, community) {
    view.replaceChildren(document.querySelector('#archive-layout').content.cloneNode(true));
    papers.sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));
    const years = archiveIndex(papers);
    const requested = params.get('date') || '';
    const yearGroup = years.get(requested.slice(0, 4));
    const date = years.has(requested) || yearGroup?.has(requested) ? requested : '';
    const search = document.querySelector('#paper-search');
    const results = document.querySelector('#paper-results');
    const dateLinks = document.querySelector('#date-links');
    const count = document.querySelector('#paper-count');
    const searchable = papers.map(paper => normalizeText([
        paper.title, ...paper.authors, paper.venue, paper.summary, paper.published,
        paper.openreview && 'OpenReview ' + paper.openreview,
        paper.arxiv && 'arXiv alphaXiv ' + paper.arxiv
    ].filter(Boolean).join(' ')));
    // On disk, remember search edits in the fragment so the file URL itself stays intact.
    const fragmentQuery = fromDisk ? new URLSearchParams(location.hash.slice(1)).get('q') : null;
    search.value = fragmentQuery ?? params.get('q') ?? '';

    function filter() {
        const query = search.value.trim();
        const terms = normalizeText(query).split(/\s+/).filter(Boolean);
        const matches = papers.filter((paper, i) => paper.published.startsWith(date)
            && terms.every(term => searchable[i].includes(term)));
        renderDateLinks(dateLinks, years, date, query);
        renderResults(results, matches, date, query, community);
        count.textContent = countLabel(matches.length);
    }
    search.addEventListener('input', () => {
        const query = search.value.trim();
        const url = fromDisk ? '#' + new URLSearchParams({ q: query }) : archiveUrl(date, query);
        history.replaceState(null, '', url);
        filter();
    });
    filter();
}

function subpage() {
    const back = element('a', '←  Paper archive', 'back-link');
    back.href = 'papers.html';
    const content = element('div', '', 'subpage-content');
    view.className = 'subpage';
    view.replaceChildren(back, content);
    return content;
}

function loadScript(path) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.onload = resolve;
        script.onerror = () => reject(new Error('Could not load ' + path));
        script.src = path;
        document.head.append(script);
    });
}

async function loadJson(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error('Could not load ' + path);
    return response.json();
}

async function loadCatalogue() {
    if (fromDisk) {
        await loadScript('data/paper-archive-offline.js');
        return offlinePaperArchive.papers;
    }
    return loadJson('data/papers.json');
}

function loadDiscussion(paper) {
    if (fromDisk) return offlinePaperArchive.discussions[paper.id];
    return loadJson('data/discussions/' + encodeURIComponent(paper.id) + '.json');
}

async function loadComments(paper) {
    if (fromDisk) return offlinePaperArchive.comments?.[paper.id] || [];
    const response = await fetch('data/comments/' + encodeURIComponent(paper.id) + '.json');
    // Papers without comments have no compiled comment file.
    if (response.status === 404) return [];
    if (!response.ok) throw new Error('Could not load comments');
    return (await response.json()).comments;
}

async function loadCommunity() {
    if (fromDisk) return offlinePaperArchive.community || null;
    try {
        return await loadJson('data/community.json');
    } catch {
        // The archive still works without profiles and activity.
        return null;
    }
}

async function openPage() {
    const papers = await loadCatalogue();
    const [community] = await Promise.all([loadCommunity(),
        loadScript('js/paper-comments.js').then(() => loadScript('js/paper-community.js'))]);
    paperCommunity.renderSidebar(document.querySelector('#community-sidebar'), community, papers);
    if (params.has('paper')) {
        const paper = papers.find(entry => entry.id === params.get('paper'));
        const content = subpage();
        if (!paper) {
            document.title = 'Paper not found · FLaNN Seminars';
            content.append(element('h1', 'Paper not found'), element('p', 'Browse the archive to find a discussion.'));
            return;
        }
        document.title = paper.title + ' · FLaNN Seminars';
        await loadScript('js/paper-detail.js');
        await paperDetail.renderPaperDetail(content, paper, loadDiscussion, loadComments);
    } else if (params.has('people')) {
        paperCommunity.renderPeople(subpage(), community, params.get('people'));
    } else if (params.has('user')) {
        paperCommunity.renderProfile(subpage(), params.get('user'), community, papers);
    } else if (params.has('suggest')) {
        document.title = 'Suggest a paper · FLaNN Seminars';
        await loadScript('js/paper-suggestion.js');
        paperSuggestion.renderSuggestion(subpage(), papers);
    } else {
        renderArchive(papers, community);
    }
}

openPage().catch(() => {
    const reload = element('button', 'Try again', 'button');
    reload.addEventListener('click', () => location.reload());
    view.replaceChildren(element('h1', 'The archive could not load'), reload);
});
