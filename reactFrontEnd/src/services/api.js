const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const fetchMovies = async (endpoint) => {
  if (!API_KEY) {
    throw new Error("Missing VITE_TMDB_API_KEY environment variable");
  }
  const separator = endpoint.includes("?") ? "&" : "?";
  const response = await fetch(`${BASE_URL}${endpoint}${separator}api_key=${API_KEY}`);
  if (!response.ok) {
    throw new Error(`TMDB request failed (${response.status})`);
  }
  const data = await response.json();
  return data.results;
};

export const getPopularMovies = () => fetchMovies("/movie/popular");

export const searchMovie = (query) =>
  fetchMovies(`/search/movie?query=${encodeURIComponent(query)}`);

