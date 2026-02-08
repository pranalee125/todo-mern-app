const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Todo = require("./models/todoModule.js");

const app = express();
const PORT =process.env.PORT || 3000;

// Connect to LOCAL MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/todoapp")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.log("❌ MongoDB Connection Error:", err.message));

// Middleware
app.use(cors());
app.use(express.json());

// ========== API ROUTES ==========

// 1. Health Check
app.get("/api/v1/status", (req, res) => {
  res.status(200).json({ 
    status: "API is running....",
    database: "MongoDB Connected",
    timestamp: new Date().toISOString()
  });
});

// 2. GET all todos
app.get("/api/v1/todos", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// 3. GET single todo
app.get("/api/v1/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    
    if (!todo) {
      return res.status(404).json({ 
        success: false, 
        message: "Todo not found" 
      });
    }
    
    res.status(200).json({
      success: true,
      data: todo
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// 4. POST create todo
app.post('/api/v1/todos', async (req, res) => {
  try {
    const { title, description, completed } = req.body;
    
    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: "Title is required"
      });
    }
    
    const newTodo = new Todo({
      title: title.trim(),
      description: description || "",
      completed: completed || false
    });
    
    const savedTodo = await newTodo.save();
    
    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: savedTodo
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }
    
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
});

// 5. PUT update todo
app.put("/api/v1/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!todo) {
      return res.status(404).json({ 
        success: false, 
        message: "Todo not found" 
      });
    }
    
    res.status(200).json({ 
      success: true, 
      message: "Todo updated successfully",
      data: todo 
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// 6. DELETE todo
app.delete("/api/v1/todos/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    
    if (!todo) {
      return res.status(404).json({ 
        success: false, 
        message: "Todo not found" 
      });
    }
    
    res.status(200).json({ 
      success: true, 
      message: "Todo deleted successfully",
      data: todo 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📊 Health: http://localhost:${PORT}/api/v1/status`);
  console.log(`📝 Todos: http://localhost:${PORT}/api/v1/todos`);
});

module.exports = app;