import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-content">
        <span className="badge">Online Movie Ticket Booking</span>

        <h1>
          Book Your <span>Favorite Movies</span>
        </h1>

        <p>
          Discover the latest movies, choose your preferred seats, receive
          instant booking confirmations, and get AI-powered movie
          recommendations.
        </p>

        <div className="hero-buttons">
          <button
            className="primary-btn"
            onClick={() => navigate("/movies")}
          >
            Explore Movies
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;