import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  
  const addToFavorites = () => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    
    if (!favs.find((m) => m.imdbID === movie.imdbID)) {
      favs.push(movie);
      localStorage.setItem("favorites", JSON.stringify(favs));
      alert("Added to Favorites ❤️");
    } else {
      alert("Already in Favorites!");
    }
  };

  return (
    <div className="movie-card">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}
        alt={movie.Title}
      />
      <h3>{movie.Title}</h3>
      <p>Year: {movie.Year}</p>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Link to={`/movie/${movie.imdbID}`} className="details-btn">
          View Details
        </Link>

        <button className="fav-btn" onClick={addToFavorites}>
          ❤️
        </button>
      </div>
    </div>
  );
}
