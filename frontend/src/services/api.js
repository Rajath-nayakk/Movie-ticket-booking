import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================
// Movies APIs
// ==========================

export const getMovies = () => api.get("/movies");

export const getMovieById = (id) => api.get(`/movies/${id}`);

// ==========================
// Shows APIs
// ==========================

export const getShowsByMovie = (movieId) =>
  api.get(`/shows/movie/${movieId}`);

export const getSeats = (showId) =>
  api.get(`/shows/${showId}/seats`);

// ==========================
// Booking APIs
// ==========================

// Updated: user_id is now required
export const lockSeats = (user_id, show_id, seat_numbers) =>
  api.post("/bookings/lock-seats", {
    user_id,
    show_id,
    seat_numbers,
  });

export const bookTickets = (bookingData) =>
  api.post("/bookings/book-tickets", bookingData);

export const cancelBooking = (booking_id) =>
  api.post("/bookings/cancel-booking", {
    booking_id,
  });

// ==========================
// AI Recommendation API
// ==========================

export const getRecommendations = (user_id) =>
  api.post("/recommend-movie", {
    user_id,
  });

export default api;