import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await api.get(`/movies/${id}`);
        setMovie(response.data.data);
      } catch (error) {
        console.error("Error fetching movie:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div
        style={{
          color: "white",
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        Loading...
      </div>
    );
  }

  if (!movie) {
    return (
      <div
        style={{
          color: "white",
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        Movie Not Found
      </div>
    );
  }

  return (
    <div className="movie-details">
      <div className="details-card">
        <img
          src={
            movie.poster_url ||
            "https://via.placeholder.com/350x500?text=Movie"
          }
          alt={movie.title}
          className="details-image"
        />

        <div className="details-content">
          <h1>{movie.title}</h1>

          <p>
            <strong>Genre:</strong> {movie.genre}
          </p>

          <p>
            <strong>Language:</strong> {movie.language}
          </p>

          <p>
            <strong>Duration:</strong> {movie.duration} mins
          </p>

          <p>
            <strong>Rating:</strong> ⭐ {movie.rating}
          </p>

          <Link
            to={`/booking/${movie.movie_id}`}
            className="book-btn"
          >
            Continue Booking
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;