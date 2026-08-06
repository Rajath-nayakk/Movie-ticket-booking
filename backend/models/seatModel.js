const supabase = require("../config/db");

const getSeatsByShowId = async (showId) => {

    const { data, error } = await supabase
        .from("seats")
        .select("*")
        .eq("show_id", showId);

    if (error) {
        throw error;
    }

    return data;
};

module.exports = {
    getSeatsByShowId
};