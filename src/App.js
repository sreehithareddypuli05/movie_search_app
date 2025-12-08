import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import Favorites from "./components/Favorites";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);

  const searchMovies = async (query) => {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=f30c77a&s=${query}`
    );
    const data = await response.json();

    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }
  };

  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <div className="container">
              <h1 className="title">🎬 Movie Search App</h1>
              <SearchBar onSearch={searchMovies} />
              <MovieList movies={movies} />
            </div>
          }
        />

        {/* Movie Details */}
        <Route path="/movie/:id" element={<MovieDetails />} />

        {/* Favorites */}
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </Router>
  );
}

export default App;
