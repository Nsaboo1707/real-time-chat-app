# Real-Time Chat Application

A real-time messaging application built with **React**, **Node.js**, **Express**, **Redux Toolkit**, **Axios**, and **Socket.IO**.

## Features

- Send messages through a REST API.
- Fetch the current message history when the app loads.
- Broadcast new messages instantly to connected clients with Socket.IO.
- Manage messages and connection status with Redux Toolkit.
- Send a message by pressing Enter.
- Basic server-side validation for usernames and message text.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite |
| State management | Redux Toolkit, React Redux |
| HTTP requests | Axios |
| Backend | Node.js, Express |
| Real-time communication | Socket.IO |
| Cross-origin requests | CORS |

## Project Structure

```text
real-time-chat-app/
├── client/
│   ├── src/
│   │   ├── app/
│   │   │   └── store.js
│   │   ├── features/
│   │   │   └── chat/
│   │   │       └── chatSlice.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Nsaboo1707/real-time-chat-app.git
cd real-time-chat-app
```

### 2. Install and start the backend

Open a terminal:

```bash
cd server
npm install
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Install and start the frontend

Open a second terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`).

To test messaging, open the app in two browser tabs, enter a username in each, and send a message.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/messages` | Returns the messages currently held by the server |
| POST | `/api/messages` | Validates and stores a message, then broadcasts it |

Example POST request body:

```json
{
  "username": "Alex",
  "message": "Hello!"
}
```

## How It Works

1. The React app fetches the current message list from Express with Axios.
2. The response is stored in the Redux chat slice.
3. When a user sends a message, Axios makes a POST request to the backend.
4. Express validates the message and adds it to the in-memory message array.
5. The backend broadcasts the saved message using the Socket.IO `receive_message` event.
6. Each connected client receives the event and updates its Redux state.

**Responsibilities:** Axios handles HTTP requests, Socket.IO delivers real-time updates, and Redux Toolkit manages frontend state.

## Current Limitations

- Messages are kept in server memory and are lost when the backend process restarts.
- User authentication, private conversations, and chat rooms are not implemented.
- CORS is configured for local development at `http://localhost:5173`.

## Planned Improvements

- Persist messages in MongoDB.
- Add user registration and authentication.
- Add chat rooms and private conversations.
- Improve the chat interface and message delivery states.
- Add automated tests and stronger error handling.

## Author

**Nakshatra Saboo**

- GitHub: [Nsaboo1707](https://github.com/Nsaboo1707)
- Repository: [real-time-chat-app](https://github.com/Nsaboo1707/real-time-chat-app)
