import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#181A2F",
        padding: "18px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #37415C",
      }}
    >
      <h2
        style={{
          color: "#FDA481",
          fontWeight: "700",
          letterSpacing: "1px",
          margin: 0,
        }}
      >
        Movie Booking
      </h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          Home
        </Link>

        <Link
          to="/movies"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          Movies
        </Link>

        <Link
          to="/recommendation"
          style={{
            color: "#FDA481",
            textDecoration: "none",
            fontWeight: "600",
          }}
        >
          AI Recommendation
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;