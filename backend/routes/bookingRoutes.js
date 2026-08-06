const express = require("express");
const router = express.Router();

const bookingController = require("../controllers/bookingController");
const { validateBooking } = require("../middleware/validation");

// ===============================
// Lock Seats
// ===============================
router.post(
  "/lock-seats",
  validateBooking,
  bookingController.lockSeats
);

// ===============================
// Book Tickets
// ===============================
router.post(
  "/book-tickets",
  validateBooking,
  bookingController.bookTickets
);

// ===============================
// Cancel Booking
// ===============================
router.post(
  "/cancel-booking",
  bookingController.cancelBooking
);

module.exports = router;