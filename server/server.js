const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

// Temporary in-memory storage. Messages are cleared when the server restarts.
const messages = [];

const allowedOrigin = "http://localhost:5173";

const io = new Server(server, {
  cors: {
    origin: allowedOrigin,
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("Chat application backend is running!");
});

// REST API: return the messages currently stored in memory.
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

// REST API: validate and store a message, then broadcast it to connected clients.
app.post("/api/messages", (req, res) => {
  const { username, message } = req.body ?? {};

  if (
    typeof username !== "string" ||
    typeof message !== "string" ||
    !username.trim() ||
    !message.trim()
  ) {
    return res.status(400).json({
      error: "Username and message are required."
    });
  }

  const newMessage = {
    id: Date.now().toString(),
    username: username.trim(),
    message: message.trim(),
    time: new Date().toLocaleTimeString()
  };

  messages.push(newMessage);

  // Notify every connected client, including the sender.
  io.emit("receive_message", newMessage);

  return res.status(201).json({
    success: true,
    message: "Message sent successfully.",
    data: newMessage
  });
});

// Socket.IO connection lifecycle. Chat messages are sent through the REST API above.
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
