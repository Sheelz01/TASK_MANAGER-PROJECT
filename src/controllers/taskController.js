import db from "../models/index.js";
const Task = db.Task;

// Create a new task
export const createTask = async (req, res) => {
  try {
    const { title, description, dueDate, category } = req.body;
    const task = await Task.create({
      title,
      description,
      dueDate: dueDate || null,
      category,
      userId: req.user.id
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all tasks for the logged-in user
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.findAll({ 
      where: { userId: req.user.id }, 
      order: [["createdAt", "DESC"]] 
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a single task by ID
export const getTask = async (req, res) => {
  try {
    const task = await Task.findOne({ 
      where: { id: req.params.id, userId: req.user.id } 
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update a task by ID
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findOne({ 
      where: { id: req.params.id, userId: req.user.id } 
    });
    if (!task) return res.status(404).json({ message: "Task not found" });

    await task.update(req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a task by ID
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({ 
      where: { id: req.params.id, userId: req.user.id } 
    });
    if (!task) return res.status(404).json({ message: "Task not found" });

    await task.destroy();
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- NEW: Update the latest task ---
export const updateLatestTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { userId: req.user.id },
      order: [["createdAt", "DESC"]]
    });
    if (!task) return res.status(404).json({ message: "No tasks found" });

    await task.update(req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// --- NEW: Delete the latest task ---
export const deleteLatestTask = async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { userId: req.user.id },
      order: [["createdAt", "DESC"]]
    });
    if (!task) return res.status(404).json({ message: "No tasks found" });

    await task.destroy();
    res.json({ message: "Latest task deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
