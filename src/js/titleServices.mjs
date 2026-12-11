

export default class TitleService {
    constructor() {
        this.baseUrl = "https://api.themoviedb.org/3";
        this.key = import.meta.env.VITE_TMDB_KEY;
        this.option = {
            method: "GET",
            headers: {
                Authorization: `Bearer ${this.key}`,
                accept: "application/json"
            }
        }
    }

    async request(endpoint) {
        if (!this.key) {
            throw new Error("TMDB API key is missing the key");
        }

        const response = await fetch(`${this.baseUrl}${endpoint}`, this.option);
        
        if (!response.ok){
            throw new Error(`The movie request failed: ${response.status}`);
        } 

        return response.json();
    }

    async getTitle(endpoint = "/discover/movie") {
        const data = await this.request(endpoint);
        return data.results ?? [];
    }

    // Detail endpoints return one movie object instead of a results array.
    getTitleDetails(id) {
        if (!/^\d+$/.test(String(id))) {
            throw new Error("A valid movie ID is required.");
        }

        return this.request(`/movie/${encodeURIComponent(id)}`);
    }

    trending(){
        return this.getTitle("/trending/movie/week")
    }
    
    topRated(){
        return this.getTitle("/movie/top_rated")
    }

    serchTitle(param){
        return this.getTitle(`/search/movie?query=${encodeURIComponent(param)}`)
    }

}

export class StreamService{
    constructor(){
        this.API_KEY = import.meta.env.VITE_WM_KEY;
    }

    async getStreamService(tmdbId){
        const services = await fetch(`https://api.watchmode.com/v1/title/movie-${tmdbId}/sources/?apiKey=${this.API_KEY}&regions=US`)
        return services.json();
    }

}


// https://developers.themoviedb.org/3/genres/get-movie-list
// https://api.themoviedb.org/3/genre/movie/list?api_key=[MY_KEY]&language=en-US
// MOVIE
// Action          28
// Adventure       12
// Animation       16
// Comedy          35
// Crime           80
// Documentary     99
// Drama           18
// Family          10751
// Fantasy         14
// History         36
// Horror          27
// Music           10402
// Mystery         9648
// Romance         10749
// Science Fiction 878
// TV Movie        10770
// Thriller        53
// War             10752
// Western         37