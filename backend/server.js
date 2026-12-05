
import "dotenv/config";

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

import cropRoutes from "./routes/cropRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/crops", cropRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/chat", chatRoutes);

// Temporary Chat API Test
app.get("/api/chat-test", (req, res) => {
  console.log("CHAT TEST ROUTE WORKING");

  res.json({
    success: true,
    message: "Chat route is working!"
  });
});

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AgroSmart AI Agriculture Platform!",
    status: "Backend running successfully"
  });
});

// Backend Test
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "AgroSmart API is working!"
  });
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log("--------------------------------");
      console.log("AgroSmart Backend Started");
      console.log(`Server: http://localhost:${PORT}`);
      console.log("MongoDB: Connected");
      console.log("AI Assistant: /api/chat/ask");
      console.log("Chat Test: /api/chat-test");
      console.log("--------------------------------");
    });

  } catch (error) {
    console.error("Server startup failed:", error);
  }
};

startServer();
