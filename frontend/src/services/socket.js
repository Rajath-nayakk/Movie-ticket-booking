import { io } from "socket.io-client";

const socket = io("http://localhost:5000", {
  transports: ["websocket"],
  autoConnect: true,
});

socket.on("connect", () => {
  console.log("✅ Connected to Socket.IO:", socket.id);
});

socket.on("disconnect", () => {
  console.log("❌ Disconnected from Socket.IO");
});

export default socket;