import { useEffect, useState } from "react";
import socket from "../services/socket";

function BookingSuccess() {
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    socket.on("bookingConfirmed", (data) => {
      console.log("Booking Event:", data);

      setBooking(data.booking);
    });

    return () => {
      socket.off("bookingConfirmed");
    };
  }, []);

  return (
    <div
      style={{
        color: "white",
        padding: "80px",
        textAlign: "center",
      }}
    >
      <h1>🎉 Booking Successful</h1>

      {booking ? (
        <>
          <h2>Booking ID: {booking.booking_id}</h2>

          <h3>Status: {booking.status}</h3>

          <h3>Total: ₹{booking.total_amount}</h3>
        </>
      ) : (
        <h2>Waiting for booking confirmation...</h2>
      )}
    </div>
  );
}

export default BookingSuccess;