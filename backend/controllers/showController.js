const seatModel = require("../models/seatModel");

const getAvailableSeats = async (req, res) => {

    try {

        const { showId } = req.params;

        const seats = await seatModel.getSeatsByShowId(showId);

        res.status(200).json({
            success: true,
            count: seats.length,
            data: seats
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
const showModel = require("../models/showModel");

// Get all shows of a movie
const getShowsByMovieId = async (req, res) => {
  try {
    const { movieId } = req.params;

    const shows = await showModel.getShowsByMovieId(movieId);

    res.status(200).json({
      success: true,
      count: shows.length,
      data: shows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
    getAvailableSeats,
    getShowsByMovieId,
};