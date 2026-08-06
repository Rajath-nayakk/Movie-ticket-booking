import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";

import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import Booking from "./pages/Booking";
import Recommendation from "./pages/Recommendation";
import BookingSuccess from "./pages/BookingSuccess";

function Home() {
  return (
    <>
      <Hero />
      <Features />
    </>
  );
}

function NotFound() {
  return (
    <div
      style={{
        color: "white",
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>404</h1>
      <p>Page Not Found</p>
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Movies */}
        <Route path="/movies" element={<Movies />} />

        {/* Movie Details */}
        <Route path="/movies/:id" element={<MovieDetails />} />

        {/* Booking */}
        <Route path="/booking/:movieId" element={<Booking />} />

        {/* Booking Success */}
        <Route
          path="/booking-success"
          element={<BookingSuccess />}
        />

        {/* AI Recommendation */}
        <Route
          path="/recommendation"
          element={<Recommendation />}
        />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;