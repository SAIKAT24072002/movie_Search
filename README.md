# Cinemania - Movie Search App

A professional, responsive, and beautifully designed movie search application built with React, TailwindCSS, and the OMDB API.

## Features
- **Comprehensive Search**: Search for movies, series, and episodes using the OMDB API.
- **Filtering**: Dropdown filter to refine your search strictly by type (movie, series, episode).
- **Pagination**: Navigate through large sets of search results easily.
- **Detailed View**: Click on any movie card to view full details including plot, actors, director, release year, IMDb rating, and Metascore.
- **Cinematic UI/UX**: Designed with a premium dark theme and smooth hover/transition effects using TailwindCSS.
- **Robust Error Handling**: Graceful fallbacks and user-friendly messages for failed API calls or missing data.

## Tech Stack
- **Frontend**: React (Vite)
- **Routing**: React Router DOM (`react-router-dom`)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **API**: OMDB API

## Getting Started

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up the environment variables:
   - Create a `.env` file in the root directory.
   - Add your OMDB API key:
     ```
     VITE_OMDB_API_KEY=your_api_key_here
     ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:5173`.

## Notes
- The application implements API-based pagination limiting to 10 results per page, which is the standard response structure of the OMDB API.
- The OMDB API may sometimes return a `401 Unauthorized` or `Invalid API Key` error right after a key is generated. If you encounter this, please wait a few minutes for the OMDB API servers to fully activate your key and try again.
