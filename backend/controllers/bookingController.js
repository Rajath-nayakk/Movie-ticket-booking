const bookingModel = require("../models/bookingModel");

// ===============================
// Lock Seats
// ===============================
const lockSeats = async (req, res) => {
  try {
    const { user_id, show_id, seat_numbers } = req.body;

    const result = await bookingModel.lockSeats(
      user_id,
      show_id,
      seat_numbers
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Book Tickets
// ===============================
const bookTickets = async (req, res) => {
  try {
    const result = await bookingModel.bookTickets(req.body);

    if (result.success) {
      const io = req.app.get("io");

      io.emit("bookingConfirmed", {
        success: true,
        message: "Booking Confirmed Successfully",
        booking: result.booking,
      });

      io.emit("seatBooked", {
        show_id: req.body.show_id,
        seat_numbers: req.body.seat_numbers,
      });
    }

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===============================
// Cancel Booking
// ===============================
const cancelBooking = async (req, res) => {
  try {
    const result = await bookingModel.cancelBooking(req.body.booking_id);

    if (result.success) {
      const io = req.app.get("io");

      io.emit("bookingCancelled", {
        booking_id: req.body.booking_id,
        message: "Booking Cancelled Successfully",
      });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  lockSeats,
  bookTickets,
  cancelBooking,
};