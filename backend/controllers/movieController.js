const movieModel = require("../models/movieModel");

const getAllMovies = async (req, res) => {
    try {
        const movies = await movieModel.getAllMovies();

        res.status(200).json({
            success: true,
            count: movies.length,
            data: movies,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getMovieById = async (req, res) => {
    try {
        const movie = await movieModel.getMovieById(req.params.id);

        res.status(200).json({
            success: true,
            data: movie,
        });

    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    getAllMovies,
    getMovieById,
};