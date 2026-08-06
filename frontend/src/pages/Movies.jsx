import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import api from "../services/api";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await api.get("/movies");

        console.log(response.data);

        setMovies(response.data.data);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          color: "white",
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        Loading Movies...
      </div>
    );
  }

  return (
    <div className="movies-page">
      <h1>Now Showing</h1>

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.movie_id}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}

export default Movies;