

import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useSelector, useDispatch } from "react-redux";

import api from "./services/api";

import {
  addMessage,
  setMessages,
  setConnectionStatus
} from "./features/chat/chatSlice";

// Connect to backend
const socket = io("http://localhost:5000");

function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");

  // Redux hooks
  const dispatch = useDispatch();

  const messages = useSelector(
    (state) => state.chat.messages
  );

  const connected = useSelector(
    (state) => state.chat.connected
  );

  // Fetch previous messages using Axios GET
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await api.get("/messages");

        dispatch(setMessages(response.data));

        console.log("Messages fetched:", response.data);
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
    };

    fetchMessages();
  }, [dispatch]);

  // Socket.IO connection and message listener
  useEffect(() => {
    const handleConnect = () => {
      dispatch(setConnectionStatus(true));
    };

    const handleDisconnect = () => {
      dispatch(setConnectionStatus(false));
    };

    const handleReceiveMessage = (data) => {
      dispatch(addMessage(data));
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("receive_message", handleReceiveMessage);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("receive_message", handleReceiveMessage);
    };
  }, [dispatch]);

  // Send message using Axios POST
  const sendMessage = async () => {
    if (!username.trim() || !message.trim()) {
      alert("Please enter username and message");
      return;
    }

    try {
      await api.post("/messages", {
        username: username.trim(),
        message: message.trim()
      });

      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Unable to send message. Check backend connection.");
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Real-Time Chat Application</h1>

      <h3>
        Connection Status:{" "}
        <span style={{ color: connected ? "green" : "red" }}>
          {connected ? "Connected" : "Disconnected"}
        </span>
      </h3>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <div
        style={{
          border: "1px solid gray",
          padding: "15px",
          marginTop: "20px",
          marginBottom: "20px",
          height: "300px",
          overflowY: "auto"
        }}
      >
        {messages.length === 0 ? (
          <p>No messages yet. Start chatting!</p>
        ) : (
          messages.map((msg) => (
            <p key={msg.id}>
              <strong>{msg.username}: </strong>
              {msg.message}
              <small> ({msg.time})</small>
            </p>
          ))
        )}
      </div>

      <input
        type="text"
        placeholder="Type your message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
      />

      <button onClick={sendMessage}>
        Send Message
      </button>
    </div>
  );
}

export default App;
