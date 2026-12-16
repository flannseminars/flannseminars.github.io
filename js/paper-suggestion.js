const paperSuggestion = (() => {
    "use strict";

    const issueDraft = "https://github.com/flannseminars/flannseminars.github.io/issues/new";
    const modernArxivId = /^\d{2}(?:0[1-9]|1[0-2])\.\d{4,5}$/;
    const legacyArxivId = /^([a-z][a-z-]+)(?:\.[a-z]{2})?\/(\d{2}(?:0[1-9]|1[0-2])\d{3})$/i;

    function arxivId(value) {
        const id = value.replace(/v[1-9]\d*$/i, "");
        if (modernArxivId.test(id)) return id;
        const legacy = legacyArxivId.exec(id);
        // Older links may include the subject class, e.g. math.GT/0309136.
        return legacy ? `${legacy[1].toLowerCase()}/${legacy[2]}` : null;
    }

    function parsePaperLink(value) {
        let url;
        const input = value.trim();
        try {
            url = new URL(input.includes("://") ? input : `https://${input}`);
        } catch {
            return null;
        }
        if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.port) return null;

        const host = url.hostname.replace(/^www\./, "");
        const path = url.pathname.replace(/\/$/, "");
        if (host === "openreview.net" && ["/forum", "/pdf"].includes(path)) {
            const id = url.searchParams.get("id") || "";
            if (!/^[\w-]+$/.test(id)) return null;
            return { source: "openreview", id, url: `https://openreview.net/forum?id=${id}` };
        }

        const isAlpha = host === "alphaxiv.org";
        if (!isAlpha && !["arxiv.org", "export.arxiv.org"].includes(host)) return null;
        const route = isAlpha
            ? /^\/(?:[a-z]{2}(?:-[a-zA-Z]{2,4})?\/)?(?:abs|pdf|html|overview)\/(.+)$/
            : /^\/(?:abs|pdf|html)\/(.+)$/;
        const match = route.exec(path);
        if (!match) return null;
        const id = arxivId(match[1].replace(/\.pdf$/i, ""));
        if (!id) return null;
        return { source: "arxiv", id, url: `https://${isAlpha ? "www.alphaxiv.org" : "arxiv.org"}/abs/${id}` };
    }

    function resolveSuggestion(papers, value) {
        const link = parsePaperLink(value);
        if (!link) return null;
        const match = papers.find(paper => {
            if (link.source === "openreview") return paper.openreview === link.id;
            return paper.arxiv && arxivId(paper.arxiv) === link.id;
        });
        if (match) return { paperUrl: `?paper=${encodeURIComponent(match.id)}` };

        const draft = new URL(issueDraft);
        draft.searchParams.set("title", `Paper suggestion — ${link.id}`);
        draft.searchParams.set("body", `Paper: ${link.url}\n\nWhat would you like to discuss? (optional)\n\n`);
        return { issueUrl: draft.href };
    }

    function renderSuggestion(container, papers) {
        const section = document.createElement("section");
        section.className = "paper-suggestion";
        section.innerHTML = `
            <h1>Suggest a paper</h1>
            <p>Paste a paper link to find its discussion. For a new paper, you can send the organizers a suggestion through GitHub. They review each suggestion before adding it.</p>
            <form class="suggestion-form">
                <label for="paper-link">OpenReview, arXiv, or alphaXiv link</label>
                <div class="suggestion-controls">
                    <input id="paper-link" type="text" inputmode="url" autocomplete="url" spellcheck="false"
                        placeholder="https://openreview.net/forum?id=…" required aria-describedby="suggestion-result">
                    <button type="submit">Check paper</button>
                </div>
            </form>
            <div id="suggestion-result" class="suggestion-feedback" aria-live="polite"></div>`;
        container.replaceChildren(section);

        const form = section.querySelector("form");
        const input = section.querySelector("input");
        const feedback = section.querySelector(".suggestion-feedback");
        input.addEventListener("input", () => {
            feedback.replaceChildren();
            input.removeAttribute("aria-invalid");
        });
        form.addEventListener("submit", event => {
            event.preventDefault();
            const target = resolveSuggestion(papers, input.value);
            if (!target) {
                feedback.textContent = "Use an OpenReview forum or PDF link, or an arXiv or alphaXiv link containing the paper’s arXiv ID.";
                input.setAttribute("aria-invalid", "true");
                input.focus();
                return;
            }

            if (target.paperUrl) {
                window.location.assign(target.paperUrl);
                return;
            }

            const message = document.createElement("p");
            message.textContent = "This link is new to the archive. Review your draft on GitHub and submit it when you’re ready.";
            const action = document.createElement("a");
            action.href = target.issueUrl;
            action.className = "suggestion-action";
            action.textContent = "Open GitHub issue draft";
            feedback.replaceChildren(message, action);
        });
    }

    return { parsePaperLink, resolveSuggestion, renderSuggestion };
})();
