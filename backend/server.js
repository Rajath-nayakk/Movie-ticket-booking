const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const morgan = require("morgan");
const fs = require("fs");
const path = require("path");

const supabase = require("./config/db");
const { connectRedis } = require("./config/redis");
const logger = require("./config/logger");

const movieRoutes = require("./routes/movieRoutes");
const showRoutes = require("./routes/showRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const aiRoutes = require("./routes/aiRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();
const server = http.createServer(app);

// =======================================
// Create Logs Folder if not exists
// =======================================
const logsDir = path.join(__dirname, "logs");

if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

// =======================================
// Morgan Log Stream
// =======================================
const accessLogStream = fs.createWriteStream(
  path.join(logsDir, "access.log"),
  { flags: "a" }
);
// =======================================
// Socket.IO
// =======================================
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.set("io", io);

// =======================================
// Middleware
// =======================================
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Terminal Logs
app.use(morgan("dev"));

// Save API Logs
app.use(
  morgan("combined", {
    stream: accessLogStream,
  })
);

// =======================================
// Redis
// =======================================
connectRedis();

// =======================================
// Routes
// =======================================
app.use("/api/movies", movieRoutes);
app.use("/api/shows", showRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api", aiRoutes);
app.use(errorHandler);
// =======================================
// Home
// =======================================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Movie Ticket Booking API is running 🚀",
  });
});

// =======================================
// Test Database
// =======================================
app.get("/test-db", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("movies")
      .select("*");

    if (error) throw error;

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });

  } catch (error) {
    logger.error(error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// =======================================
// Error Middleware
// =======================================
app.use(errorHandler);

// =======================================
// Socket Events
// =======================================
io.on("connection", (socket) => {

  logger.info(`Client Connected : ${socket.id}`);
  console.log("✅ Client Connected:", socket.id);

  socket.on("disconnect", () => {

    logger.info(`Client Disconnected : ${socket.id}`);
    console.log("❌ Client Disconnected:", socket.id);

  });

});
// =======================================
// Test Error Logger
// =======================================
app.get("/test-error", (req, res, next) => {
  next(new Error("This is a test error"));
});

// =======================================
// Start Server
// =======================================
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {

  logger.info(`Server Started on Port ${PORT}`);

  console.log(`🚀 Server running on http://localhost:${PORT}`);

});