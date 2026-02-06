import { API_KEY, BASE_URL } from "../config/apiConfig";

export const fetchMovies = async (endpoint, params = "", page = 1) => {

    try {
        const response = await fetch(BASE_URL + "/" + endpoint+`?api_key=${API_KEY}${params}&page=${page}`)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`)
        }

        const data = await response.json()
        return data.results

    } catch (error) {
        console.error("Fetching error: ", error)
    }

}

export const MovieService = {
    getNowPlaying: () => fetchMovies("movie/now_playing"),
    getPopular: () => fetchMovies("movie/popular"),
    getTopRated: () => fetchMovies("movie/top_rated"),
    getUpcoming: () => fetchMovies("movie/upcoming"),
};

export const TVService = {
    getAiringToday: () => fetchMovies("tv/airing_today"),
    getOnTheAir: () => fetchMovies("tv/on_the_air"),
    getPopular: () => fetchMovies("tv/popular"),
    getTopRated: () => fetchMovies("tv/top_rated"),
};

export const SearchService = {
  search: (type, query) => fetchMovies(`search/${type}`, `&query=${query}`),
};