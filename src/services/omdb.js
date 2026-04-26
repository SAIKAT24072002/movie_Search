const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

/**
 * Fetch movies by search query, type, and page
 * @param {string} query - The search term
 * @param {string} type - The type of content (movie, series, episode) or empty string
 * @param {number} page - The page number
 * @returns {Promise<Object>} - The API response object
 */
export const searchMovies = async (query, type = '', page = 1) => {
  if (!query) {
    return { Response: 'False', Error: 'Please enter a search term.' };
  }

  try {
    let url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}`;
    if (type) {
      url += `&type=${type}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching movies:", error);
    return { Response: 'False', Error: 'Failed to fetch data from OMDB API.' };
  }
};

/**
 * Fetch detailed information for a specific movie
 * @param {string} id - The IMDb ID
 * @returns {Promise<Object>} - The detailed movie response object
 */
export const getMovieDetails = async (id) => {
  if (!id) return null;

  try {
    const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return { Response: 'False', Error: 'Failed to fetch movie details.' };
  }
};
