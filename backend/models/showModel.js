const supabase = require("../config/db");

const getShowsByMovieId = async (movieId) => {
  const { data, error } = await supabase
    .from("shows")
    .select("*")
    .eq("movie_id", movieId)
    .order("show_time", { ascending: true });

  if (error) throw error;

  return data;
};

module.exports = {
  getShowsByMovieId,
};