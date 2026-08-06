const supabase = require("../config/db");
const { redisClient } = require("../config/redis");
const logger = require("../config/logger");

// ===============================
// Lock Seats
// ===============================
const lockSeats = async (userId, showId, seats) => {
  // -------------------------------
  // Validate User
  // -------------------------------
  const { data: user, error: userError } = await supabase
    .from("users")
    .select("user_id")
    .eq("user_id", userId)
    .single();

  if (userError || !user) {
    logger.error(
      `Invalid User ID: ${userId} attempted to lock seats for Show ${showId}`
    );

    return {
      success: false,
      message: "Invalid User ID",
    };
  }

  // -------------------------------
  // Validate Show
  // -------------------------------
  const { data: show, error: showError } = await supabase
    .from("shows")
    .select("show_id")
    .eq("show_id", showId)
    .single();

  if (showError || !show) {
    logger.error(
      `Invalid Show ID: ${showId} requested by User ${userId}`
    );

    return {
      success: false,
      message: "Invalid Show",
    };
  }

  const lockedSeats = [];

  for (const seat of seats) {
    // -------------------------------
    // Validate Seat
    // -------------------------------
    const { data: seatData, error: seatError } = await supabase
      .from("seats")
      .select("seat_id, status")
      .eq("show_id", showId)
      .eq("seat_number", seat)
      .single();

    if (seatError || !seatData) {
      logger.error(
        `Seat ${seat} does not exist for Show ${showId}. User ${userId}`
      );

      return {
        success: false,
        message: `Seat ${seat} does not exist`,
      };
    }

    if (seatData.status === "BOOKED") {
      logger.error(
        `Seat ${seat} already booked. User ${userId}`
      );

      return {
        success: false,
        message: `${seat} is already booked`,
      };
    }

    const key = `seat:${showId}:${seat}`;

    const existingUser = await redisClient.get(key);

    if (existingUser && existingUser !== String(userId)) {
      logger.error(
        `Seat ${seat} already locked by User ${existingUser}. Requested by User ${userId}`
      );

      return {
        success: false,
        message: `${seat} is already locked by another user`,
      };
    }

    await redisClient.setEx(key, 300, String(userId));

    logger.info(
      `Seat ${seat} locked by User ${userId} for Show ${showId}`
    );

    lockedSeats.push(seat);
  }

  return {
    success: true,
    message: "Seats locked successfully",
    seats: lockedSeats,
  };
};

// ===============================
// Book Tickets
// ===============================
const bookTickets = async ({ user_id, show_id, seat_numbers }) => {
  // -------------------------------
  // Validate User
  // -------------------------------
  const { data: user, error: userError } = await supabase
    .from("users")
    .select("user_id")
    .eq("user_id", user_id)
    .single();

  if (userError || !user) {
    logger.error(
      `Invalid User ID: ${user_id} attempted booking for Show ${show_id}`
    );

    return {
      success: false,
      message: "Invalid User ID",
    };
  }

  // -------------------------------
  // Validate Show
  // -------------------------------
  const { data: show, error: showError } = await supabase
    .from("shows")
    .select("show_id")
    .eq("show_id", show_id)
    .single();

  if (showError || !show) {
    logger.error(
      `Invalid Show ID: ${show_id} requested by User ${user_id}`
    );

    return {
      success: false,
      message: "Invalid Show",
    };
  }

  // -------------------------------
  // Validate Locked Seats
  // -------------------------------
  for (const seat of seat_numbers) {
    const key = `seat:${show_id}:${seat}`;

    const lockedBy = await redisClient.get(key);

    if (!lockedBy) {
      logger.error(
        `Booking failed. Seat ${seat} is not locked. User ${user_id}`
      );

      return {
        success: false,
        message: `${seat} is not locked`,
      };
    }

    if (lockedBy !== String(user_id)) {
      logger.error(
        `Booking failed. Seat ${seat} locked by User ${lockedBy}. Requested by User ${user_id}`
      );

      return {
        success: false,
        message: `${seat} is locked by another user`,
      };
    }
  }

  // -------------------------------
  // Create Booking
  // -------------------------------
  const { data: booking, error: bookingError } = await supabase
    .from("bookings")
    .insert([
      {
        user_id,
        show_id,
        total_amount: seat_numbers.length * 200,
        status: "CONFIRMED",
      },
    ])
    .select()
    .single();

  if (bookingError) {
    logger.error(`Booking Insert Failed : ${bookingError.message}`);
    throw bookingError;
  }

  // -------------------------------
  // Update Seats
  // -------------------------------
  for (const seat of seat_numbers) {
    const { data: seatData, error: seatError } = await supabase
      .from("seats")
      .select("seat_id")
      .eq("show_id", show_id)
      .eq("seat_number", seat)
      .single();

    if (seatError) {
      logger.error(seatError.message);
      throw seatError;
    }

    await supabase
      .from("seats")
      .update({
        status: "BOOKED",
      })
      .eq("seat_id", seatData.seat_id);

    await supabase.from("booking_seats").insert([
      {
        booking_id: booking.booking_id,
        seat_id: seatData.seat_id,
      },
    ]);

    await redisClient.del(`seat:${show_id}:${seat}`);
  }

  logger.info(
    `Booking Successful. Booking ID: ${booking.booking_id}, User: ${user_id}`
  );

  return {
    success: true,
    message: "Tickets booked successfully",
    booking,
  };
};

// ===============================
// Cancel Booking
// ===============================
const cancelBooking = async (bookingId) => {
  const { data: booking, error: bookingError } = await supabase
    .from("bookings")
    .update({
      status: "CANCELLED",
    })
    .eq("booking_id", bookingId)
    .select()
    .single();

  if (bookingError) {
    logger.error(`Cancel Booking Failed : ${bookingError.message}`);
    throw bookingError;
  }

  const { data: bookingSeats, error: bookingSeatsError } = await supabase
    .from("booking_seats")
    .select("seat_id")
    .eq("booking_id", bookingId);

  if (bookingSeatsError) {
    logger.error(bookingSeatsError.message);
    throw bookingSeatsError;
  }

  for (const seat of bookingSeats) {
    await supabase
      .from("seats")
      .update({
        status: "AVAILABLE",
      })
      .eq("seat_id", seat.seat_id);
  }

  logger.info(`Booking Cancelled. Booking ID: ${bookingId}`);

  return {
    success: true,
    message: "Booking cancelled successfully",
    booking,
  };
};

module.exports = {
  lockSeats,
  bookTickets,
  cancelBooking,
};