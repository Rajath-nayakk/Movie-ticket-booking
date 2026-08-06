const supabase = require("../config/db");
const groqService = require("../services/groqService");

const recommendMovie = async (req, res) => {
  try {
    const { user_id } = req.body;

    // Get user's booked movie genres
    const { data, error } = await supabase
      .from("bookings")
      .select(`
        show_id,
        shows (
          movie_id,
          movies (
            genre
          )
        )
      `)
      .eq("user_id", user_id);

    if (error) throw error;

    const genres = [];

    data.forEach((item) => {
      if (
        item.shows &&
        item.shows.movies &&
        item.shows.movies.genre
      ) {
        genres.push(item.shows.movies.genre);
      }
    });

    // ==========================
    // No booking history
    // ==========================
    if (genres.length === 0) {
      const { data: movies, error: movieError } = await supabase
        .from("movies")
        .select("title")
        .limit(5);

      if (movieError) throw movieError;

      const movieList = movies.map((movie) => `• ${movie.title}`).join("\n");

      return res.json({
        success: true,
        recommendation:
          "No booking history found.\n\nYou may enjoy these popular movies:\n\n" +
          movieList,
      });
    }

    // ==========================
    // AI Recommendation
    // ==========================
    const recommendation = await groqService.recommendMovies(genres);

    res.json({
      success: true,
      recommendation,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  recommendMovie,
};