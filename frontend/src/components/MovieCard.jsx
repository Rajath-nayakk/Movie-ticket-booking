import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img
        src={
          movie.poster_url ||
          "https://via.placeholder.com/300x420?text=Movie"
        }
        alt={movie.title}
        className="movie-image"
      />

      <div className="movie-content">
        <h2>{movie.title}</h2>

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
          to={`/movies/${movie.movie_id}`}
          className="book-btn"
        >
          🎟 Book Now
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;