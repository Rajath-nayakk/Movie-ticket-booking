import { useState } from "react";
import { getRecommendations } from "../services/api";

function Recommendation() {
  const [userId, setUserId] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRecommend = async () => {
    if (!userId) {
      alert("Please enter a User ID");
      return;
    }

    try {
      setLoading(true);

      const response = await getRecommendations(Number(userId));

      setRecommendation(response.data.recommendation);
    } catch (error) {
      console.error(error);
      alert("Failed to get recommendation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "500px",
          background: "#37415C",
          padding: "35px",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
        }}
      >
        <h1 style={{ color: "#FDA481", marginBottom: "20px" }}>
          🤖 AI Movie Recommendation
        </h1>

        <input
          type="number"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "8px",
            border: "none",
            marginBottom: "20px",
            fontSize: "16px",
          }}
        />

        <button
          onClick={handleRecommend}
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            background: "#B4182D",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          {loading ? "Getting Recommendation..." : "Get Recommendation"}
        </button>

        {recommendation && (
          <div
            style={{
              marginTop: "25px",
              background: "#242E49",
              padding: "20px",
              borderRadius: "10px",
              whiteSpace: "pre-line",
            }}
          >
            <h3 style={{ color: "#FDA481" }}>Recommended Movies</h3>

            <p>{recommendation}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Recommendation;