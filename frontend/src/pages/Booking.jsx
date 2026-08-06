import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function Booking() {
  const { movieId } = useParams();

  const [shows, setShows] = useState([]);
  const [seats, setSeats] = useState([]);

  const [selectedShow, setSelectedShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const [loadingShows, setLoadingShows] = useState(true);
  const [loadingSeats, setLoadingSeats] = useState(false);

  const [userId, setUserId] = useState("");

  // ===========================
  // Fetch Shows
  // ===========================
  useEffect(() => {
    async function fetchShows() {
      try {
        const res = await api.get(`/shows/movie/${movieId}`);
        setShows(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingShows(false);
      }
    }

    fetchShows();
  }, [movieId]);

  // ===========================
  // Fetch Seats
  // ===========================
  const handleShowClick = async (showId) => {
    setSelectedShow(showId);
    setSelectedSeats([]);
    setLoadingSeats(true);

    try {
      const res = await api.get(`/shows/${showId}/seats`);
      setSeats(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSeats(false);
    }
  };

  // ===========================
  // Select Seat
  // ===========================
  const toggleSeat = (seat) => {
    if (seat.status === "BOOKED" || seat.is_booked) return;

    const exists = selectedSeats.find(
      (s) => s.seat_id === seat.seat_id
    );

    if (exists) {
      setSelectedSeats(
        selectedSeats.filter((s) => s.seat_id !== seat.seat_id)
      );
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  // ===========================
  // Lock Seats
  // ===========================
  const handleLockSeats = async () => {
    if (!userId) {
      alert("Enter User ID");
      return;
    }

    if (!selectedShow || selectedSeats.length === 0) {
      alert("Please select seats first.");
      return;
    }

    try {
      const res = await api.post("/bookings/lock-seats", {
        user_id: Number(userId),
        show_id: selectedShow,
        seat_numbers: selectedSeats.map(
          (seat) => seat.seat_number
        ),
      });

      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Unable to lock seats.");
    }
  };

  // ===========================
  // Book Tickets
  // ===========================
  const handleBookTickets = async () => {
    if (!userId) {
      alert("Enter User ID");
      return;
    }

    if (!selectedShow) {
      alert("Select Show");
      return;
    }

    if (selectedSeats.length === 0) {
      alert("Select seats");
      return;
    }

    try {
      const res = await api.post("/bookings/book-tickets", {
        user_id: Number(userId),
        show_id: selectedShow,
        seat_numbers: selectedSeats.map(
          (seat) => seat.seat_number
        ),
      });

      alert(res.data.message);

      setSelectedSeats([]);

      // Refresh seat list after booking
      const refresh = await api.get(`/shows/${selectedShow}/seats`);
      setSeats(refresh.data.data);

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Booking Failed");
    }
  };

  // ===========================
  // Loading
  // ===========================
  if (loadingShows) {
    return (
      <h2
        style={{
          color: "white",
          textAlign: "center",
          marginTop: "80px",
        }}
      >
        Loading Shows...
      </h2>
    );
  }

  return (
    <div className="booking-page">
      <h1>Select Show</h1>

      <div className="shows-container">
        {shows.map((show) => (
          <div
            key={show.show_id}
            className={`show-card ${
              selectedShow === show.show_id
                ? "selected-show"
                : ""
            }`}
            onClick={() => handleShowClick(show.show_id)}
          >
            <h3>
              {new Date(show.show_time).toLocaleString()}
            </h3>

            <h2>₹ {show.price}</h2>
          </div>
        ))}
      </div>

      <hr />

      <h1>Available Seats</h1>

      {loadingSeats ? (
        <h3 style={{ color: "white" }}>
          Loading Seats...
        </h3>
      ) : (
        <div className="seat-grid">
          {seats.map((seat) => (
            <button
              key={seat.seat_id}
              className={`seat ${
                seat.status === "BOOKED" || seat.is_booked
                  ? "booked"
                  : selectedSeats.find(
                      (s) => s.seat_id === seat.seat_id
                    )
                  ? "selected"
                  : ""
              }`}
              onClick={() => toggleSeat(seat)}
            >
              {seat.seat_number}
            </button>
          ))}
        </div>
      )}

      <div className="booking-summary">
        <h2>Booking Summary</h2>

        <p>
          <strong>Selected Seats:</strong>{" "}
          {selectedSeats.length === 0
            ? "None"
            : selectedSeats
                .map((seat) => seat.seat_number)
                .join(", ")}
        </p>

        <p>
          <strong>Total Seats:</strong> {selectedSeats.length}
        </p>
      </div>

      <div className="booking-form">
        <h2>Book Tickets</h2>

        <input
          type="number"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          <button
            className="book-btn"
            onClick={handleLockSeats}
          >
            Lock Seats
          </button>

          <button
            className="book-btn"
            onClick={handleBookTickets}
          >
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}

export default Booking;