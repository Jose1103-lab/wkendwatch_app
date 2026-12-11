import { escapeHtml } from "./utils.mjs";

export default class TitleView {
    constructor(service, parentElement) {
        this.service = service;
        this.parentElement = parentElement;
    }

    async init() {
        // Reading the ID from the URL keeps detail pages reloadable and shareable.
        const id = new URLSearchParams(window.location.search).get("id");

        if (!this.parentElement) {
            throw new Error("The title details container was not found.");
        }

        if (!id || !/^\d+$/.test(id)) {
            this.parentElement.textContent = "No title was selected. Open this page from a title card.";
            return;
        }

        this.parentElement.textContent = "Loading title details...";

        try {
            const title = await this.service.getTitleDetails(id);
            this.render(title);
        } catch (error) {
            this.parentElement.textContent = `Unable to load title details: ${error.message}`;
            console.error(error);
        }
    }

    render(title) {
        // Escape API-provided text before inserting it into the page as HTML.
        const name = escapeHtml(title.title || "Untitled");
        const overview = escapeHtml(title.overview || "No overview is available.");
        const posterUrl = title.poster_path
            ? `https://image.tmdb.org/t/p/w500${escapeHtml(title.poster_path)}`
            : "";
        const releaseDate = escapeHtml(title.release_date || "Unavailable");
        const rating = Number(title.vote_average);
        const genres = (title.genres ?? [])
            .map((genre) => escapeHtml(genre.name))
            .join(", ") || "Unavailable";
        const runtime = title.runtime ? `${title.runtime} minutes` : "Unavailable";

        this.parentElement.innerHTML = `
            <article class="title-detail">
                ${posterUrl ? `<img class="title-detail-poster" src="${posterUrl}" alt="Poster for ${name}">` : ""}
                <div class="title-detail-content">
                    <h2>${name}</h2>
                    ${title.tagline ? `<p class="title-detail-tagline">${escapeHtml(title.tagline)}</p>` : ""}
                    <p class="title-detail-overview">${overview}</p>
                    <dl class="title-detail-facts">
                        <div><dt>Release date</dt><dd>${releaseDate}</dd></div>
                        <div><dt>Rating</dt><dd>${Number.isFinite(rating) ? `${rating.toFixed(1)} / 10` : "Unavailable"}</dd></div>
                        <div><dt>Runtime</dt><dd>${runtime}</dd></div>
                        <div><dt>Genres</dt><dd>${genres}</dd></div>
                    </dl>
                </div>
            </article>
        `;
    }
}