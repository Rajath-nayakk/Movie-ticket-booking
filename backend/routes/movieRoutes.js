const express = require("express");
const router = express.Router();

const movieController = require("../controllers/movieController");

router.get("/", movieController.getAllMovies);

// ADD THIS
router.get("/:id", movieController.getMovieById);

module.exports = router;