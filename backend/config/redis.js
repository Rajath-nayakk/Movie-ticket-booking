const { createClient } = require("redis");
const logger = require("./logger");

const redisClient = createClient({
  url: "redis://127.0.0.1:6379",
});

// =======================================
// Redis Error
// =======================================
redisClient.on("error", (err) => {
  logger.error(`Redis Error: ${err.message}`);
  console.error("Redis Error:", err);
});

// =======================================
// Connect Redis
// =======================================
async function connectRedis() {
  try {
    await redisClient.connect();

    logger.info("Redis Connected");
    console.log("✅ Redis Connected");

  } catch (error) {

    logger.error(`Redis Connection Failed: ${error.message}`);
    console.error("Redis Connection Failed:", error);

  }
}

module.exports = {
  redisClient,
  connectRedis,
};