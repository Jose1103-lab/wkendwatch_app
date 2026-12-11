const API_KEY = import.meta.env.VITE_TMDB_KEY;
const API_KEY2 = import.meta.env.VITE_WM_KEY;
// const API_KEY2 ="YyZ5W9W5XKYeRTDbA7uW057cJxzyNrOz5p0otdXV";

const url = "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc";
const option = {
    method: "GET",
    headers: {
        Authorization: `Bearer ${API_KEY}`,
        accept: "aplication/json"
    }
}


let imdbID = "await"
// const url2 = "https://api.watchmode.com/v1";
const url2 = `https://api.watchmode.com/v1/search/?search_field=imdb_id&search_value=${imdbID}`;
const option2 = {
    headers: {
        "X-API-key": `${API_KEY2}`
    }
}

export default async function getMovieData() {
    try {
        const response = await fetch(url, option);

        const data = await response.json();
        console.log(data)
        return data;

    } catch (err) {
        console.log("The movie request failed: ", err.message);
    }

}

async function getService() {
    try {
        const response = await fetch(url2, option2);

        const data = await response.json();
        console.log(data)
        return data;

    } catch (err) {
        console.log("The service request failed: ", err.message);
    }
}

export {
    getMovieData,
    getService
}