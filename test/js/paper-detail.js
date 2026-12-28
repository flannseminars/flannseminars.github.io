const paperDetail = (() => {
    "use strict";

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function link(text, href) {
        const node = element("a", null, text);
        node.href = href;
        return node;
    }

    function renderNote(reply, forumUrl, replyCount) {
        const note = element("details", "discussion-note");
        note.id = "note-" + reply.id;
        const summary = element("summary", "note-summary");
        summary.append(element("strong", "note-title", reply.title));
        const names = (reply.signatures || []).map(signature =>
            signature.split("/").pop().replace(/^~/, "").replaceAll("_", " "));
        const author = names.join(", ") || reply.author;
        if (author) summary.append(" · ", element("span", "note-author", author));

        const invitation = reply.invitations?.[0]?.split("/").pop().replaceAll("_", " ");
        const metadata = [];
        if (invitation && invitation !== reply.title) metadata.push(invitation);
        if (reply.posted) metadata.push(reply.posted);
        if (replyCount) metadata.push(replyCount === 1 ? "1 direct reply" : replyCount + " direct replies");
        if (metadata.length) summary.append(element("span", "note-summary-meta", metadata.join(" · ")));

        const attribution = element("p", "note-meta note-attribution");
        if (reply.author && reply.author !== author) attribution.append(reply.author, " · ");
        const source = link("Original post on OpenReview", forumUrl + "&noteId=" + encodeURIComponent(reply.id));
        source.className = "note-source";
        attribution.append(source);
        note.append(summary, attribution);

        const fields = element("dl", "note-fields");
        for (const {label, value} of reply.fields) {
            // Keep the entire source value, including Markdown, line breaks and indentation.
            const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
            const heading = element("dt", null, label.replaceAll("_", " ").replace(/^./, c => c.toUpperCase()));
            heading.dataset.field = label;
            fields.append(heading, element("dd", "field-value", text));
        }
        note.append(fields);
        if (reply.license) {
            const license = element("p", "note-meta");
            license.append(/^https?:\/\//i.test(reply.license)
                ? link("Post license", reply.license) : document.createTextNode(reply.license));
            note.append(license);
        }
        return note;
    }

    function renderThread(replies, forumUrl) {
        const list = element("div", "discussion-list");
        // Resolve parents before placing any nodes. A source may list a response first.
        const replyCounts = new Map();
        for (const reply of replies) {
            replyCounts.set(reply.replyTo, (replyCounts.get(reply.replyTo) || 0) + 1);
        }
        const notes = new Map(replies.map(reply => [reply.id, renderNote(reply, forumUrl, replyCounts.get(reply.id))]));
        const childLists = new Map();
        for (const reply of replies) {
            const parent = notes.get(reply.replyTo);
            if (!parent) {
                list.append(notes.get(reply.id));
                continue;
            }
            if (!childLists.has(reply.replyTo)) {
                const children = element("div", "discussion-children");
                parent.append(children);
                childLists.set(reply.replyTo, children);
            }
            childLists.get(reply.replyTo).append(notes.get(reply.id));
        }
        return list;
    }

    async function showDiscussion(section, paper, forumUrl, loadDiscussion) {
        const status = element("p", "discussion-status", "Loading discussion…");
        status.setAttribute("role", "status");
        section.append(status);
        try {
            const snapshot = await loadDiscussion(paper);
            if (snapshot?.complete !== true || snapshot.sample || snapshot.forum !== paper.openreview ||
                !Array.isArray(snapshot.replies)) {
                throw new Error("Complete public discussion unavailable");
            }
            const thread = snapshot.replies.length
                ? renderThread(snapshot.replies, forumUrl)
                : element("p", null, "This forum had no public replies on that date.");
            status.before(thread);
            status.textContent = snapshot.asOf
                ? "Discussion snapshot from " + snapshot.asOf
                : "Discussion snapshot imported on " + snapshot.importedOn;
            if (snapshot.source?.url?.startsWith("https://")) {
                status.append(" · ", link(snapshot.source.label || "Snapshot source", snapshot.source.url));
            }
            status.append(" · ", link("OpenReview comment terms", "https://openreview.net/legal/terms"));
        } catch {
            // Without a local copy there is nothing to show here; the forum link above still works.
            section.remove();
        }
    }

    async function renderPaperDetail(container, paper, loadDiscussion, loadComments) {
        const article = element("article", "paper-detail");
        const forumId = encodeURIComponent(paper.openreview || "");
        const forumUrl = "https://openreview.net/forum?id=" + forumId;
        // Pre-2007 arXiv identifiers have a category and a slash before the number.
        const arxivId = paper.arxiv && paper.arxiv.split("/").map(encodeURIComponent).join("/");
        const pdf = paper.openreview ? "https://openreview.net/pdf?id=" + forumId : "https://arxiv.org/pdf/" + arxivId;
        const pdfLine = element("p");
        pdfLine.append(link("PDF", pdf));
        const discussion = element("section", "paper-section");
        const actions = element("p", "discussion-actions");
        if (paper.openreview) actions.append(link("Discuss on OpenReview", forumUrl));
        if (arxivId) actions.append(link("Discuss on alphaXiv", "https://www.alphaxiv.org/abs/" + arxivId));
        discussion.append(element("h2", null, "Discussion"), actions);
        const pending = [];
        // The public OpenReview discussion, when there is one, comes before the site's own comments.
        if (paper.openreview) {
            const review = element("section", "paper-subsection");
            review.append(element("h3", null, "Public OpenReview discussion"));
            discussion.append(review);
            pending.push(showDiscussion(review, paper, forumUrl, loadDiscussion));
        }
        const community = element("section", "paper-subsection community-comments");
        discussion.append(community);
        article.append(element("h1", null, paper.title), pdfLine, discussion);
        container.replaceChildren(article);
        pending.push(paperComments.renderComments(community, paper, loadComments));
        await Promise.all(pending);
        // Links to a comment or the form point into content that only exists once it has rendered.
        if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    }

    return {renderPaperDetail};
})();
