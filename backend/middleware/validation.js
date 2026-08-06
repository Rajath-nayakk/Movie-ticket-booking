const validateBooking = (req, res, next) => {
  const { user_id, show_id, seat_numbers } = req.body;

  // Validation for booking
  if (req.path === "/book-tickets") {
    if (!user_id || !show_id || !seat_numbers || seat_numbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "User ID, Show ID and Seat Numbers are required",
      });
    }
  }

  // Validation for seat locking
  if (req.path === "/lock-seats") {
    if (!show_id || !seat_numbers || seat_numbers.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Show ID and Seat Numbers are required",
      });
    }
  }

  next();
};

module.exports = {
  validateBooking,
};