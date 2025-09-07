import express from "express";
import dotenv from "dotenv";
dotenv.config();

import db from "./models/index.js"; // imports sequelize, User, Task

// Import routes
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/tasks.js";

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => res.send("🚀 Task Manager Backend Running!"));

// Start server and connect to DB
async function start() {
  try {
    await db.sequelize.authenticate();
    console.log("✅ Connected to Render PostgreSQL");

    // Sync tables
    await db.sequelize.sync({ alter: true }); 
    console.log("✅ Database synced (tables recreated)");

    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    console.error("❌ Failed to start server:", err);
  }
}

start();
