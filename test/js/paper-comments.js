const paperComments = (() => {
    "use strict";

    // Comments, thanks and profiles are proposed as pull requests that add one file to this branch.
    const repository = "flannseminars/flannseminars.github.io";
    const branch = "codex/paper-discussions-test";
    const githubUser = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
    // Browsers and GitHub reject much longer links, so longer comments are pasted instead.
    const maxLinkLength = 8000;
    const storageKey = "flann-github-username";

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

    function externalLink(text, href) {
        const node = link(text, href);
        node.target = "_blank";
        node.rel = "noopener";
        return node;
    }

    function profileUrl(github) {
        return "papers.html?user=" + encodeURIComponent(github);
    }

    function commentUrl(paper, id) {
        return "papers.html?paper=" + encodeURIComponent(paper) + "#comment-" + id;
    }

    // Storage can be unavailable, for example in private windows. Remembering is only a convenience.
    function rememberedUser() {
        try {
            return localStorage.getItem(storageKey) || "";
        } catch {
            return "";
        }
    }

    function rememberUser(username) {
        try {
            localStorage.setItem(storageKey, username);
        } catch {
            // Nothing to do: the person types it again next time.
        }
    }

    function cleanUser(value) {
        return value.trim().replace(/^@/, "");
    }

    function initials(name) {
        const letters = name.split(/\s+/).filter(Boolean).map(word => [...word][0]);
        return (letters.length > 1 ? letters[0] + letters.at(-1) : letters[0] || "?").toUpperCase();
    }

    function avatar(person, size = 32) {
        const fallback = element("span", "comment-avatar comment-initials", initials(person.name));
        fallback.style.width = fallback.style.height = size + "px";
        fallback.setAttribute("aria-hidden", "true");
        // Sample comments use made-up usernames, which may belong to real people.
        if (person.sample) return fallback;
        const image = element("img", "comment-avatar");
        image.src = "https://github.com/" + encodeURIComponent(person.github) + ".png?size=" + size * 2;
        image.alt = "";
        image.width = image.height = size;
        image.loading = "lazy";
        image.addEventListener("error", () => image.replaceWith(fallback), {once: true});
        return image;
    }

    function githubHandle(person) {
        const handle = "@" + person.github;
        return person.sample
            ? element("span", "comment-handle", handle)
            : externalLink(handle, "https://github.com/" + encodeURIComponent(person.github));
    }

    function newFileLink(path, text) {
        // GitHub offers people without write access a fork and a pull request for the new file.
        const url = new URL(`https://github.com/${repository}/new/${branch}`);
        url.searchParams.set("filename", path);
        if (text !== undefined) url.searchParams.set("value", text);
        return url.href;
    }

    function editFileLink(path) {
        return `https://github.com/${repository}/edit/${branch}/${path}`;
    }

    function today() {
        const now = new Date();
        return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
            .map(part => String(part).padStart(2, "0")).join("-");
    }

    function header(lines) {
        return ["---", ...lines, "---", ""].join("\n");
    }

    function commentFile({name, github, date, replyTo, body}) {
        const lines = ["name: " + name, "github: " + github, "date: " + date];
        if (replyTo) lines.push("reply_to: " + replyTo);
        return header(lines) + "\n" + body + "\n";
    }

    function thanksList(thanks) {
        const line = element("p", "comment-thanks");
        line.append("Thanked by ");
        thanks.forEach((entry, i) => {
            if (i) line.append(i === thanks.length - 1 ? " and " : ", ");
            line.append(link(entry.name || entry.github, profileUrl(entry.github)));
        });
        return line;
    }

    function thanksForm(paper, comment) {
        const form = element("form", "thanks-form");
        form.noValidate = true;
        const input = element("input");
        Object.assign(input, {id: "thanks-" + comment.id, autocomplete: "username", spellcheck: false,
            maxLength: 40, value: rememberedUser()});
        const label = element("label", null, "Your GitHub username");
        label.htmlFor = input.id;
        const submit = element("button", "comment-submit", "Thank on GitHub");
        submit.type = "submit";
        const result = element("p", "comment-hint");
        result.setAttribute("role", "status");
        form.append(label, input, submit, result);
        input.addEventListener("input", () => input.setCustomValidity(""));
        form.addEventListener("submit", event => {
            event.preventDefault();
            const username = cleanUser(input.value);
            input.value = username;
            const own = username.toLowerCase() === comment.github.toLowerCase();
            const already = (comment.thanks || []).some(t => t.github.toLowerCase() === username.toLowerCase());
            input.setCustomValidity(!githubUser.test(username) ? "Enter your GitHub username, such as octocat."
                : own ? "You can't thank your own comment."
                    : already ? "You have already thanked this comment." : "");
            if (!form.reportValidity()) return;
            rememberUser(username);
            // One file per person and comment, so a thanks can't be counted twice.
            const path = `data/thanks/${paper.id}/${comment.id}/${username.toLowerCase()}.md`;
            const url = newFileLink(path, header(["github: " + username, "date: " + today()]));
            window.open(url, "_blank", "noopener");
            result.replaceChildren("GitHub opened in a new tab. Propose the file, then open the pull request. If it did not open, ",
                externalLink("open it again", url), ".");
        });
        return form;
    }

    function renderComment(paper, comment, onReply) {
        const item = element("article", "community-comment");
        item.id = "comment-" + comment.id;
        const top = element("header", "comment-header");
        const byline = element("span", "comment-byline");
        // Without a display name, the username alone identifies the commenter.
        if (comment.name !== comment.github) {
            const name = link(comment.name, profileUrl(comment.github));
            name.className = "comment-name";
            byline.append(name, " ");
        }
        byline.append(comment.name === comment.github
            ? Object.assign(link("@" + comment.github, profileUrl(comment.github)), {className: "comment-name"})
            : githubHandle(comment));
        const meta = element("span", "comment-meta");
        meta.append(link(comment.date, "#" + item.id));
        if (comment.featured) meta.append(" · ", element("span", "comment-featured-label", "Featured"));
        if (comment.sample) meta.append(" · ", element("span", "comment-sample", "Sample comment"));
        top.append(avatar(comment), byline, meta);
        item.append(top, element("div", "comment-body", comment.body));

        if (comment.featured) {
            const note = element("p", "comment-featured-note");
            note.append(element("strong", null, "Featured by the organizers: "), comment.featured);
            item.append(note);
        }
        if (comment.thanks?.length) item.append(thanksList(comment.thanks));

        const actions = element("div", "comment-actions");
        const reply = element("button", "comment-action", "Reply");
        reply.type = "button";
        reply.addEventListener("click", () => onReply(comment));
        const thank = element("button", "comment-action", "Thank");
        thank.type = "button";
        thank.setAttribute("aria-expanded", "false");
        let form = null;
        thank.addEventListener("click", () => {
            if (!form) {
                form = thanksForm(paper, comment);
                actions.after(form);
            } else {
                form.hidden = !form.hidden;
            }
            thank.setAttribute("aria-expanded", String(!form.hidden));
            if (!form.hidden) form.querySelector("input").focus();
        });
        actions.append(reply, thank);
        item.append(actions);
        return item;
    }

    function renderThread(paper, comments, onReply) {
        const list = element("div", "comment-list");
        const items = new Map(comments.map(comment => [comment.id, renderComment(paper, comment, onReply)]));
        const replyLists = new Map();
        for (const comment of comments) {
            const parent = items.get(comment.replyTo);
            if (!parent) {
                list.append(items.get(comment.id));
                continue;
            }
            if (!replyLists.has(comment.replyTo)) {
                const replies = element("div", "comment-replies");
                parent.append(replies);
                replyLists.set(comment.replyTo, replies);
            }
            replyLists.get(comment.replyTo).append(items.get(comment.id));
        }
        return list;
    }

    function field(labelText, control, hint) {
        const wrapper = element("div", "comment-field");
        const label = element("label", null, labelText);
        label.htmlFor = control.id;
        wrapper.append(label);
        if (hint) {
            const note = element("span", "comment-hint", hint);
            note.id = control.id + "-hint";
            control.setAttribute("aria-describedby", note.id);
            wrapper.append(note);
        }
        wrapper.append(control);
        return wrapper;
    }

    function renderForm(paper) {
        const form = element("form", "comment-form");
        form.id = "add-comment";
        form.noValidate = true;
        form.append(element("h4", null, "Add a comment"));

        const replyLine = element("p", "comment-replying");
        replyLine.hidden = true;
        const replyName = element("strong");
        const cancel = element("button", "comment-action", "Cancel reply");
        cancel.type = "button";
        replyLine.append("Replying to ", replyName, " · ", cancel);

        const name = element("input");
        Object.assign(name, {id: "comment-name", autocomplete: "name", maxLength: 100});
        const github = element("input");
        Object.assign(github, {id: "comment-github", autocomplete: "username", required: true,
            spellcheck: false, maxLength: 40, value: rememberedUser()});
        const body = element("textarea");
        Object.assign(body, {id: "comment-body", rows: 7, required: true});
        const submit = element("button", "comment-submit", "Continue on GitHub");
        submit.type = "submit";
        const result = element("div", "comment-result");
        result.setAttribute("role", "status");

        form.append(
            replyLine,
            field("Name", name, "Shown with your comment. Leave it blank to show only your username."),
            field("GitHub username", github, "Submit from this account. Your comment links to its profile."),
            field("Comment", body, "Plain text. Line breaks are kept."),
            element("p", "comment-hint", "GitHub opens a new file containing your comment. Sign in, " +
                "propose the change, then open the pull request. Your comment appears here after an " +
                "organizer reviews and merges it. Merged comments stay in the repository's history, " +
                "even if they are removed later."),
            submit, result);

        let replyTo = null;
        function setReply(comment) {
            replyTo = comment?.id || null;
            replyLine.hidden = !comment;
            replyName.textContent = comment ? comment.name : "";
        }
        cancel.addEventListener("click", () => {
            setReply(null);
            body.focus();
        });

        for (const control of [github, body]) {
            control.addEventListener("input", () => control.setCustomValidity(""));
        }
        form.addEventListener("submit", event => {
            event.preventDefault();
            const username = cleanUser(github.value);
            github.value = username;
            github.setCustomValidity(githubUser.test(username) ? "" : "Enter your GitHub username, such as octocat.");
            body.setCustomValidity(body.value.trim() ? "" : "Write a comment.");
            if (!form.reportValidity()) return;
            rememberUser(username);

            const date = today();
            // The date, username and a random suffix keep each comment in its own file.
            const id = `${date}-${username.toLowerCase()}-${Math.random().toString(36).slice(2, 6)}`;
            const path = `data/comments/${paper.id}/${id}.md`;
            const text = commentFile({
                // A line break would end the header line, so the name stays on one line.
                name: name.value.replace(/\s+/g, " ").trim() || username,
                github: username, date, replyTo,
                body: body.value.replace(/\r\n?/g, "\n").replace(/\s+$/, ""),
            });
            const prefilled = newFileLink(path, text);
            result.replaceChildren();
            if (prefilled.length <= maxLinkLength) {
                window.open(prefilled, "_blank", "noopener");
                result.append("GitHub opened in a new tab. If it did not, ", externalLink("open it again", prefilled), ".");
                return;
            }
            // Too long for a link: open an empty file with the right name and let them paste.
            const copy = element("textarea", "comment-copy");
            Object.assign(copy, {readOnly: true, rows: 8, value: text});
            copy.setAttribute("aria-label", "Comment file to paste on GitHub");
            result.append(element("p", null, "This comment is too long to fill in automatically. " +
                "Copy the text below, then paste it into the new file."), copy,
                externalLink("Open the new file on GitHub", newFileLink(path)));
            copy.select();
        });

        return {form, setReply, focus: () => body.focus()};
    }

    async function renderComments(section, paper, loadComments) {
        const heading = element("h3", null, "Comments");
        section.append(heading);
        const {form, setReply, focus} = renderForm(paper);
        function reply(comment) {
            setReply(comment);
            form.scrollIntoView({behavior: "smooth", block: "nearest"});
            focus();
        }
        try {
            const comments = await loadComments(paper);
            if (comments.length) {
                heading.textContent = `Comments (${comments.length})`;
                section.append(renderThread(paper, comments, reply));
            } else {
                section.append(element("p", "comment-empty", "No comments yet. Yours would be the first."));
            }
        } catch {
            section.append(element("p", "comment-empty", "Comments could not load. Reload to try again."));
        }
        section.append(form);
    }

    return {renderComments, commentFile, newFileLink, editFileLink, avatar, githubHandle, profileUrl, thanksList,
        commentUrl, externalLink, header};
})();
