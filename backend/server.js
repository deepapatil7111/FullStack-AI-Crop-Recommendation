
import "dotenv/config";

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

import cropRoutes from "./routes/cropRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/crops", cropRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/recommendations", recommendationRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AgroSmart AI Agriculture Platform!",
    status: "Backend running successfully",
  });
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "AgroSmart API is working!",
  });
});

const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`AgroSmart server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
  }
};

startServer();
