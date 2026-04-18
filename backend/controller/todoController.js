// controller/todoController.js

const Todo = require("../models/todoModule");

exports.getAllTodos = async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        
        res.json({
            success: true,
            count: todos.length,
            data: todos
        });
    } catch (err) {
        console.error("Error getting todos:", err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.getTodo = async (req, res) => {
    try {
        const task = await Todo.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ 
                success: false,
                message: "Task not found" 
            });
        }
        res.json({
            success: true,
            data: task
        });
    } catch (err) {
        return res.status(500).json({ 
            success: false,
            message: err.message 
        });
    }
};

exports.createTodo = async (req, res) => {
    try {
        const todo = new Todo({
            title: req.body.title,
            description: req.body.description || "",
            completed: req.body.completed || false
        });

        const savedTodo = await todo.save();
        
        res.status(201).json({
            success: true,
            message: "Todo created successfully",
            data: savedTodo
        });
    } catch (err) {
        console.error("Error creating todo:", err);
        
        if (err.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: err.message
            });
        }
        
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.updateTodo = async (req, res) => {
    try {
        const task = await Todo.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ 
                success: false,
                message: "Task not found" 
            });
        }
        
        task.title = req.body.title || task.title;
        task.description = req.body.description !== undefined ? req.body.description : task.description;
        task.completed = req.body.completed !== undefined ? req.body.completed : task.completed;

        const updatedTask = await task.save();
        
        // ✅ Return consistent format with success and data
        res.json({
            success: true,
            data: updatedTask
        });
    } catch (err) {
        return res.status(500).json({ 
            success: false,
            message: err.message 
        });
    }
};

exports.deleteTodo = async (req, res) => {
    try {
        const task = await Todo.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({ 
                success: false,
                message: "Task not found" 
            });
        }
        
        // ✅ Return consistent format
        res.json({ 
            success: true,
            message: "Task deleted successfully",
            data: {}
        });
    } catch (err) {
        return res.status(500).json({ 
            success: false,
            message: err.message 
        });
    }
};

exports.toggleComplete = async (req, res) => {
    try {
        const task = await Todo.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ 
                success: false,
                message: "Task not found" 
            });
        }
        
        task.completed = !task.completed;
        task.updatedAt = Date.now();

        const updatedTask = await task.save();
        
        // ✅ Return consistent format
        res.json({
            success: true,
            data: updatedTask
        });
    } catch (err) {
        return res.status(500).json({ 
            success: false,
            message: err.message 
        });
    }
};