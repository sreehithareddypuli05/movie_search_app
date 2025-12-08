import React, { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

export default function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setMovies(stored);
  }, []);

  return (
    <div className="container">
      <h1>Your Favorites ❤️</h1>

      <div className="movie-grid">
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)
        ) : (
          <p>No favorites yet…</p>
        )}
      </div>
    </div>
  );
}
