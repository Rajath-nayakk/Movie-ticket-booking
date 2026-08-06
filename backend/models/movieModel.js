const supabase = require("../config/db");


// Get all movies
const getAllMovies = async () => {

    const { data, error } = await supabase
        .from("movies")
        .select("*");

    if (error) {
        throw error;
    }

    return data;
};


// Get movie by ID
const getMovieById = async (movie_id) => {

    const { data, error } = await supabase
        .from("movies")
        .select("*")
        .eq("movie_id", movie_id)
        .single();

    if (error) {
        throw error;
    }

    return data;
};


// Create movie
const createMovie = async (movieData) => {

    const { data, error } = await supabase
        .from("movies")
        .insert(movieData)
        .select()
        .single();


    if (error) {
        throw error;
    }

    return data;
};


module.exports = {
    getAllMovies,
    getMovieById,
    createMovie
};