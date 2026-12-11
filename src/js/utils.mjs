const baseUrl = import.meta.env.BASE_URL

async function getTemplate(path) {
    const res = await fetch(path);
    if (!res.ok) {
        throw new Error(`Could not load template: ${res.status}`);
    }

    const template = await res.text();
    return template;
}

function renderListWithTemplate(
  templateFn,
  parentElement,
  list,
  position = "afterbegin",
  clear = false,
) {
  // call the template once for each item, giving an array of HTML strings
  const htmlStrings = list.map(templateFn);

  // remove anything already in the element if asked to
  if (clear) {
    parentElement.innerHTML = "";
  }
  // join the HTML strings into one and insert at the current position
  parentElement.insertAdjacentHTML(position, htmlStrings.join(""));
}

function templateLoader(
    template,
    parentElement,
    data,
    callback) {
    parentElement.innerHTML = template;

    if (callback) {
        callback(data);
    }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

async function headerFooterLoader() {
    const hTemplate = await getTemplate(`${baseUrl}partials/header.html`)
    const hParentElement = document.querySelector("#d-header");
    templateLoader(hTemplate, hParentElement)

    const registrationButton = hParentElement.querySelector("#registration")
    registrationButton?.addEventListener("click", () => {
        window.location.href = `${baseUrl}pages/login.html`
    })
    
    const fTemplate = await getTemplate(`${baseUrl}partials/footer.html`)
    const fParentElement = document.querySelector("#d-footer");
    templateLoader(fTemplate, fParentElement)
    
}

function movieCardTemplate(movie) {
  const movieId = encodeURIComponent(String(movie.id));
  const title = escapeHtml(movie.title);
  const detailsUrl = `${baseUrl}pages/titleView.html?id=${movieId}`;
  const posterPath = movie.poster_path ? `https://image.tmdb.org/t/p/w500${escapeHtml(movie.poster_path)}` : "";
  const rating = Number(movie.vote_average ?? 0).toFixed(1);

  return `
    <li class="movie-card" data-id="${escapeHtml(movie.id)}">
        <a href="${detailsUrl}">
        <img src="${posterPath}" alt="${title}" class="movie-card-image"/>
        <a>

      <div class="movie-card-content">
        <h2 class="movie-card-title">
          <a href="${detailsUrl}">${title}</a>
        </h2>

        <p class="movie-card-year">
          ${movie.release_date?.slice(0, 4) || "N/A"}
        </p>

        <p class="movie-card-rating">
          ${rating ? `&#11088; ${rating}` : "Rating unavailable"}
        </p>

        <a
          class="movie-card-button"
          href="${detailsUrl}"
        >
          View Details
        </a>
      </div>
    </li>
  `;
}

export{
    headerFooterLoader,
    templateLoader,
    movieCardTemplate,
    renderListWithTemplate,
    escapeHtml
}