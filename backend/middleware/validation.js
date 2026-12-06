const validateBooking = (req, res, next) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Request body must be a JSON object",
    });
  }

  const { user_id, show_id, seat_numbers, booking_id } = req.body;

  // Validation for booking
  if (req.path === "/book-tickets") {
    if (!user_id || !show_id || !Array.isArray(seat_numbers) || seat_numbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "User ID, Show ID and a non-empty Seat Numbers array are required",
      });
    }
  }

  // Validation for seat locking
  if (req.path === "/lock-seats") {
    if (!show_id || !Array.isArray(seat_numbers) || seat_numbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Show ID and a non-empty Seat Numbers array are required",
      });
    }
  }

  // Validation for booking cancellation
  if (req.path === "/cancel-booking") {
    if (!booking_id) {
      return res.status(400).json({
        success: false,
        message: "Booking ID is required",
      });
    }
  }

  next();
};

module.exports = {
  validateBooking,
};
