const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Todo = require("./models/todoModule.js");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Root route (fixes Cannot GET /)
app.get("/", (req, res) => {
  res.send("Todo API is running 🚀");
});

// Connect to MongoDB (Render)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.log("❌ MongoDB Connection Error:", err.message));

// ========== API ROUTES ==========

// Health Check
app.get("/api/v1/status", (req, res) => {
  res.status(200).json({ 
    status: "API is running",
    timestamp: new Date().toISOString()
  });
});

// GET all todos
app.get("/api/v1/todos", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST create todo
app.post("/api/v1/todos", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ success: false, message: "Title is required" });
    }

    const todo = await Todo.create({
      title: title.trim(),
      description: description || "",
      completed: false
    });

    res.status(201).json({ success: true, data: todo });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
