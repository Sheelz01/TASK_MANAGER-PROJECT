import express from "express";
import auth from "../middleware/auth.js";
import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  updateLatestTask,
  deleteLatestTask
} from "../controllers/taskController.js";

const router = express.Router();

// All routes protected
router.use(auth);

// Create a new task
router.post("/", createTask);

// Get all tasks for logged-in user
router.get("/", getTasks);

// Get a single task by ID
router.get("/:id", getTask);

// Update a task by ID
router.put("/:id", updateTask);

// Delete a task by ID
router.delete("/:id", deleteTask);

// --- NEW ROUTES: Update / Delete the latest task automatically ---

// Update the latest task
router.put("/latest", updateLatestTask);

// Delete the latest task
router.delete("/latest", deleteLatestTask);

export default router;
