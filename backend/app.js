const express = require("express");
const cors = require("cors");
const Todo = require("./models/todoModule");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root route (THIS fixes Cannot GET /)
app.get("/", (req, res) => {
  res.send("Todo API is running 🚀");
});

// Health Check
app.get("/api/v1/status", (req, res) => {
  res.status(200).json({
    status: "API is running",
    timestamp: new Date().toISOString()
  });
});

// GET all todos
app.get("/api/v1/todos", async (req, res) => {
  const todos = await Todo.find().sort({ createdAt: -1 });
  res.json({ success: true, data: todos });
});

// POST create todo
app.post("/api/v1/todos", async (req, res) => {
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
});

module.exports = app;
