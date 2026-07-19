import React, { useCallback, useEffect, useState } from "react";

import MoviesList from "./components/MoviesList";
import "./App.css";

function App() {
  const [movies, setMovie] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  //const fetchMovies = () => {
  //   fetch("https://swapi.dev/api/films")
  //     .then((response) => {
  //       //console.log(response);
  //       return response.json();
  //     })
  //     .then((data) => {
  const fetchMovies = useCallback(async function () {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://swapi.dev/api/films ");
      if (!response.ok) {
        console.log("error");
        throw new Error("Something went wrong!");
      }
      const data = await response.json();
      const transformedMovie = data.results.map((movieData) => {
        return {
          id: movieData.episode_id,
          title: movieData.title,
          openingText: movieData.opening_crawl,
        };
      });
      setMovie(transformedMovie);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);
  let content = "";
  if (movies.length > 0) {
    content = <MoviesList movies={movies} />;
  }

  if (movies.length === 0) {
    content = <p>No movies found</p>;
  }
  if (error) {
    content = <p>{error}</p>;
  }
  if (isLoading) {
    content = <p>Loading ........</p>;
  }

  return (
    <React.Fragment>
      <section>
        <button onClick={fetchMovies}>Fetch Movies</button>
      </section>
      <section>
        {/* {!isLoading && movies.length > 0 && <MoviesList movies={movies} />}
        {isLoading && <p>Loading ........</p>}
        {!isLoading && movies.length === 0 && !error && <p>No movies found</p>}
        {!isLoading && error && <p>{error}</p>} */}
        {content}
      </section>
    </React.Fragment>
  );
}

export default App;
