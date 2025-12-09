import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  const fetchMovieDetails = async () => {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=f30c77a&i=${id}`
    );
    const data = await response.json();
    setMovie(data);
  };

  useEffect(() => {
    fetchMovieDetails();
}, [fetchMovieDetails]);


  if (!movie) return <h2>Loading...</h2>;

  return (
    <div className="details-container">
      <Link to="/" className="back-btn">⬅ Back</Link>

      <div className="details-card">
        <img src={movie.Poster} alt={movie.Title} />

        <div>
          <h1>{movie.Title}</h1>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Runtime:</strong> {movie.Runtime}</p>
          <p><strong>Actors:</strong> {movie.Actors}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
          <p><strong>IMDB Rating:</strong> ⭐ {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}
