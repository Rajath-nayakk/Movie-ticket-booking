const express = require("express");
const router = express.Router();

const showController = require("../controllers/showController");

// Get all shows of a movie
router.get("/movie/:movieId", showController.getShowsByMovieId);

// Get seats of a show
router.get("/:showId/seats", showController.getAvailableSeats);

module.exports = router;