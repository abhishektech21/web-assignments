import React, { useState, useEffect } from "react";
import "./App.css";

/**
 * Movie Search App Component
 *
 * Assignment 4 (Evaluation 3) - Web Technology
 * This is a Single Page Application that allows users to search for movies
 * using the OMDb API (Open Movie Database).
 *
 * Key Features:
 * - Search for movies by title
 * - Display movie results in a grid layout
 * - Handle loading and error states
 * - Responsive design for different screen sizes
 *
 * React Hooks Used:
 * - useState: For managing component state (search input, movies, loading, error)
 * - useEffect: For handling side effects (none currently, but structure ready)
 */

function App() {
  // State management using useState Hook
  // These state variables track different aspects of the application

  // Stores the current search input value
  const [searchInput, setSearchInput] = useState("");

  // Stores the array of movies fetched from the API
  const [movies, setMovies] = useState([]);

  // Tracks whether data is currently being fetched (loading state)
  const [isLoading, setIsLoading] = useState(false);

  // Stores error messages if API call fails
  const [error, setError] = useState("");

  // API key for OMDb API (free tier)
  // Note: Replace this with your own free API key from https://www.omdbapi.com/apikey.aspx
  // Free API Key: Get your own from https://www.omdbapi.com/apikey.aspx (takes 1 minute)
  const API_KEY = "897c5cfb";
  const API_URL = "https://www.omdbapi.com/";

  /**
   * Fetches movies from OMDb API based on search query
   * This function handles the asynchronous API call and updates state accordingly
   */
  const fetchMovies = async (query) => {
    // Validation: Don't search if query is empty
    if (!query.trim()) {
      setMovies([]);
      setError("");
      return;
    }

    try {
      // Clear previous errors and set loading state
      setError("");
      setIsLoading(true);

      // Make API request using fetch API
      const response = await fetch(
        `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
      );

      // Parse response as JSON
      const data = await response.json();

      // Check if API returned an error
      if (data.Response === "False") {
        setError(data.Error || "Movie not found");
        setMovies([]);
      } else {
        // Successfully fetched movies
        setMovies(data.Search || []);
        setError("");
      }
    } catch (err) {
      // Handle network or parsing errors
      setError(
        "Failed to fetch movies. Please check your internet connection."
      );
      setMovies([]);
      console.error("Error fetching movies:", err);
    } finally {
      // Always stop loading, whether successful or not
      setIsLoading(false);
    }
  };

  /**
   * Handle search button click
   * Validates input and initiates movie search
   */
  const handleSearch = () => {
    if (searchInput.trim() === "") {
      setError("Please enter a movie title to search");
      return;
    }
    fetchMovies(searchInput);
  };

  /**
   * Handle Enter key press in search input
   * Allows searching by pressing Enter instead of clicking button
   */
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  /**
   * Handle input change
   * Updates state as user types in the search field
   */
  const handleInputChange = (e) => {
    setSearchInput(e.target.value);
  };

  // Main JSX - Component rendering
  return (
    <div className="app">
      <div className="container">
        {/* Header Section */}
        <div className="header">
          <h1>🎬 Movie Search App</h1>
          <p>Find your favorite movies instantly</p>
          <p className="subtitle">
            Assignment 4 (Evaluation 3) - Web Technology
          </p>
        </div>

        {/* Search Bar Section */}
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Enter movie title (e.g., Inception, Avatar, Matrix)..."
            value={searchInput}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          />
          <button
            className="search-button"
            onClick={handleSearch}
            disabled={isLoading}
          >
            {isLoading ? "Searching..." : "Search"}
          </button>
        </div>

        {/* Loading State - Shows spinner while fetching */}
        {isLoading && (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Fetching movies...</p>
          </div>
        )}

        {/* Error State - Displays error message if something goes wrong */}
        {error && !isLoading && (
          <div className="error">
            <span className="error-icon">⚠️</span> {error}
          </div>
        )}

        {/* Movies Grid - Displays search results */}
        {movies.length > 0 && !isLoading && (
          <div className="movies-grid">
            {/* Map through movies array and create a card for each movie */}
            {movies.map((movie) => (
              <div key={movie.imdbID} className="movie-card">
                {/* Movie Poster Section */}
                <div className="movie-poster">
                  {movie.Poster && movie.Poster !== "N/A" ? (
                    <img src={movie.Poster} alt={movie.Title} />
                  ) : (
                    "📽️" // Fallback emoji if poster not available
                  )}
                </div>

                {/* Movie Information Section */}
                <div className="movie-info">
                  <h3 className="movie-title">{movie.Title}</h3>
                  <p className="movie-year">Year: {movie.Year}</p>
                  <span className="movie-type">{movie.Type.toUpperCase()}</span>
                  <p className="movie-imdbid">IMDb ID: {movie.imdbID}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State - Shows when no search has been made yet */}
        {!isLoading && !error && movies.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <p>Start searching for your favorite movies!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
