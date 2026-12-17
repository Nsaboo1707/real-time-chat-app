const express=require ("express");
const cors=require("cors");
const http=require("http");
const {Server}=require("socket.io");

// creating an express application 
const app=express();

const messages = [];

// creating HTTP server
const server=http.createServer(app);

// creating the socket.io server
const io=new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods: ["GET","POST"]
    }
});

// middleware
app.use(cors({
    origin:"http://localhost:5173"
}));

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("chst application backend is running ");
});
// Socket.IO connection
io.on("connection", (socket) => {

    console.log("A user connected:", socket.id);

    socket.on("send_message", (data) => {

    console.log("Message received:", data);

    io.emit("receive_message", data);

});
    socket.on("disconnect", () => {
        console.log("A user disconnected:", socket.id);
    });

});

// start server
const PORT=5000;
// GET API - Fetch all messages
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

// POST API - Send a new message
app.post("/api/messages", (req, res) => {
  const { username, message } = req.body;

  // Basic validation
  if (!username || !message || !username.trim() || !message.trim()) {
    return res.status(400).json({
      error: "Username and message are required"
    });
  }

  const newMessage = {
    id: Date.now().toString(),
    username: username.trim(),
    message: message.trim(),
    time: new Date().toLocaleTimeString()
  };

  // Store message
  messages.push(newMessage);

  // Broadcast message to all connected users
  io.emit("receive_message", newMessage);

  res.status(201).json({
    success: true,
    message: "Message sent successfully",
    data: newMessage
  });
});
server.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
});