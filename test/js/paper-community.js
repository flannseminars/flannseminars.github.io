const paperCommunity = (() => {
    "use strict";

    const comments = paperComments;
    const badges = {
        opened: ["Opened a discussion", "Wrote the first comment on a paper."],
        conversation: ["Sparked a conversation", "Wrote a comment that someone else replied to."],
        welcome: ["Welcomed a newcomer", "Replied to someone's first comment."],
        "wide-reader": ["Wide reader", "Commented on three or more papers."],
        featured: ["Featured", "Wrote a comment the organizers featured."],
        appreciated: ["Appreciated", "Thanked by three or more people."],
    };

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

    function today() {
        const now = new Date();
        return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
            .map(part => String(part).padStart(2, "0")).join("-");
    }

    function renderSidebar(container, community, papers) {
        if (!container || !community) return;
        const titles = new Map(papers.map(paper => [paper.id, paper.title]));
        container.replaceChildren();

        const goal = community.goal;
        if (goal && today() <= goal.deadline) {
            const box = element("section", "sidebar-portlet");
            box.append(element("h3", null, goal.title), element("p", "goal-text", goal.text));
            const progress = element("progress", "goal-progress");
            progress.max = goal.target;
            progress.value = Math.min(goal.current, goal.target);
            progress.setAttribute("aria-label", goal.title);
            const since = goal.start ? " since " + new Date(goal.start + "T00:00").toLocaleDateString("en-US",
                {month: "long", day: "numeric"}) : "";
            box.append(progress, element("p", "goal-count", `${goal.current} of ${goal.target} comments${since}`));
            container.append(box);
        }

        if (community.recent.length) {
            const box = element("section", "sidebar-portlet");
            box.append(element("h3", null, "Recent comments"));
            const list = element("ul");
            for (const entry of community.recent) {
                const item = element("li");
                item.append(link(entry.name, comments.profileUrl(entry.github)), " on ",
                    link(titles.get(entry.paper) || entry.paper, comments.commentUrl(entry.paper, entry.id)));
                list.append(item);
            }
            const everyone = element("p");
            everyone.append(link("Everyone who has commented", "papers.html?people=recent"));
            box.append(list, everyone);
            container.append(box);
        }
    }

    function statList(stats) {
        const list = element("dl", "profile-stats");
        for (const [count, one, many] of [[stats.comments, "comment", "comments"],
            [stats.replies, "reply", "replies"], [stats.papers, "paper discussed", "papers discussed"],
            [stats.thanksReceived, "thanks received", "thanks received"]]) {
            const item = element("div");
            item.append(element("dt", null, count === 1 ? one : many), element("dd", null, String(count)));
            list.append(item);
        }
        return list;
    }

    function badgeList(earned) {
        const list = element("ul", "profile-badges");
        for (const {id, count} of earned) {
            if (!badges[id]) continue;
            const [label, description] = badges[id];
            const item = element("li", "profile-badge");
            const title = element("span");
            title.append(element("strong", null, label));
            if (count > 1) title.append(element("span", "badge-count", " ×" + count));
            item.append(title, element("span", "badge-description", description));
            list.append(item);
        }
        return list;
    }

    function profileComment(entry, titles, people) {
        const item = element("article", "profile-comment");
        const top = element("p", "profile-comment-meta");
        top.append(link(titles.get(entry.paper) || entry.paper, comments.commentUrl(entry.paper, entry.id)),
            " · " + comments.commentTime(entry).text);
        if (entry.replyToName) top.append(" · Reply to " + entry.replyToName);
        item.append(top, ...comments.commentBody(entry, people));
        if (entry.featured) {
            const note = element("p", "comment-featured-note");
            note.append(element("strong", null, "Featured by the organizers: "), entry.featured);
            item.append(note);
        }
        if (entry.thanks?.length) item.append(comments.thanksList(entry.thanks));
        return item;
    }

    function editInvitation(person) {
        const path = `data/people/${person.github.toLowerCase()}.md`;
        const href = person.hasProfile ? comments.editFileLink(path)
            : comments.newFileLink(path, comments.header([`name: ${person.name}`, "homepage: "]) +
                "\nA sentence or two about what you work on or would like to discuss.\n");
        const line = element("p", "profile-edit comment-hint");
        line.append("Is this you? ", comments.externalLink(person.hasProfile ? "Edit your profile on GitHub"
            : "Add a short description on GitHub", href), ". It is published after an organizer merges it.");
        return line;
    }

    function renderProfile(container, username, community, papers) {
        const person = community?.people[username.toLowerCase()];
        if (!person) {
            document.title = "Profile not found · FLaNN Seminars";
            container.append(element("h1", null, "Profile not found"),
                element("p", null, "Profiles appear after someone's first comment is merged."));
            return;
        }
        document.title = person.name + " · FLaNN Seminars";
        const titles = new Map(papers.map(paper => [paper.id, paper.title]));
        // Mentions link to anyone who has commented anywhere.
        const people = new Map(Object.values(community.people).map(p => [p.github.toLowerCase(), p.github]));
        const page = element("article", "profile");

        const top = element("header", "profile-header");
        const names = element("div");
        names.append(element("h1", null, person.name));
        const handle = element("p", "profile-handle");
        handle.append(comments.githubHandle(person));
        if (person.sample) handle.append(" · ", element("span", "comment-sample", "Sample profile"));
        names.append(handle);
        top.append(comments.avatar(person, 64), names);
        page.append(top);

        if (person.about) page.append(element("p", "profile-about", person.about));
        if (person.homepage) {
            const home = element("p");
            home.append(comments.externalLink("Homepage", person.homepage));
            page.append(home);
        }
        if (person.firstActive) {
            page.append(element("p", "comment-meta",
                `Commenting since ${person.firstActive} · Last active ${person.lastActive}`));
        }
        page.append(statList(person.stats));

        if (person.badges.length) {
            page.append(element("h2", null, "Badges"), badgeList(person.badges));
        }
        const featured = person.comments.filter(entry => entry.featured);
        if (featured.length) {
            page.append(element("h2", null, "Featured comments"));
            for (const entry of featured) page.append(profileComment(entry, titles, people));
        }
        page.append(element("h2", null, "Comments"));
        if (person.comments.length) {
            for (const entry of person.comments) page.append(profileComment(entry, titles, people));
        } else {
            page.append(element("p", "comment-empty", "No comments yet."));
        }
        if (!person.sample) page.append(editInvitation(person));
        const everyone = element("p", "profile-edit");
        everyone.append(link("See everyone who has commented", "papers.html?people=recent"));
        page.append(everyone);
        container.append(page);
    }

    const peopleOrders = {
        recent: ["Recently active", (a, b) => (b.lastActive || "").localeCompare(a.lastActive || "")],
        newest: ["Newest", (a, b) => (b.firstActive || "").localeCompare(a.firstActive || "")],
        name: ["Name", (a, b) => a.name.localeCompare(b.name, "en", {sensitivity: "base"})],
    };

    function personCell(person) {
        const cell = element("td");
        const inner = element("div", "people-person");
        const name = link(person.name, comments.profileUrl(person.github));
        name.className = "comment-name";
        const text = element("span");
        text.append(name);
        if (person.name !== person.github) text.append(" ", comments.githubHandle(person));
        inner.append(comments.avatar(person), text);
        cell.append(inner);
        return cell;
    }

    function renderPeople(container, community, order) {
        document.title = "People · FLaNN Seminars";
        container.append(element("h1", null, "People"));
        const people = Object.values(community?.people || {}).filter(person => person.stats.comments);
        if (!people.length) {
            container.append(element("p", "comment-empty", "Nobody has commented yet. Open a paper and be the first."));
            return;
        }
        container.append(element("p", "comment-hint", "Everyone who has joined the discussion. " +
            "Open a profile to see someone's comments and badges."));
        const sort = peopleOrders[order] ? order : "recent";
        const controls = element("p", "people-sort");
        controls.append("Sort by ");
        Object.entries(peopleOrders).forEach(([key, [label]], i) => {
            if (i) controls.append(" · ");
            if (key === sort) {
                controls.append(element("strong", null, label));
            } else {
                controls.append(link(label, "papers.html?people=" + key));
            }
        });
        container.append(controls);

        // Ties fall back to the name, so the order never hints at a ranking.
        people.sort((a, b) => peopleOrders[sort][1](a, b) || peopleOrders.name[1](a, b));
        const table = element("table", "people-table");
        const head = element("tr");
        for (const label of ["Person", "Comments", "Papers", "Thanks received", "Badges", "Commenting since", "Last active"]) {
            const cell = element("th", null, label);
            cell.scope = "col";
            head.append(cell);
        }
        const header = element("thead");
        header.append(head);
        const body = element("tbody");
        for (const person of people) {
            const row = element("tr");
            row.append(personCell(person));
            for (const value of [person.stats.comments, person.stats.papers, person.stats.thanksReceived,
                person.badges.length, person.firstActive, person.lastActive]) {
                row.append(element("td", typeof value === "number" ? "people-number" : null, String(value)));
            }
            body.append(row);
        }
        table.append(header, body);
        const wrapper = element("div", "people-table-wrap");
        wrapper.append(table);
        container.append(wrapper);
    }

    function commentCount(community, paperId) {
        return community?.papers[paperId];
    }

    return {renderSidebar, renderProfile, renderPeople, commentCount};
})();
