// controller/todoController.js

// ✅ FIX 1: Import Todo model, not mongoose
const Todo = require("../models/todoModule");

exports.getAllTodos = async (req, res) => {
    try {
        // ✅ Now Todo.find() will work because Todo is your model
        const todos = await Todo.find().sort({ createdAt: -1 });
        
        res.json({
            success: true,
            count: todos.length,
            data: todos
        });
        
    } catch (err) {  // ✅ FIX 2: Added (err) parameter
        console.error("Error getting todos:", err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports. getTodo = async (req,res) =>{
    try{
        const tasks =await Todo.findById(req.params.id);
        if(!tasks){
            return res.status(404).json({message:"Task not found"});
        }
        res.json(tasks);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

exports.createTodo = async (req, res) => {
    try {
        const todo = new Todo({
            title: req.body.title,
            description: req.body.description || "", // Default value
            completed: req.body.completed || false   // Default value
        });

        const savedTodo = await todo.save();
        
        res.status(201).json({
            success: true,
            message: "Todo created successfully",
            data: savedTodo
        });
        
    } catch (err) {
        console.error("Error creating todo:", err);
        
        // Better error handling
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

exports.updateTodo = async(req,res)=>{
    try{
        const tasks = await Todo.findById(req.params.id);
        if(!tasks){
            return res.status(404).json({message:"Task not found"});
        }
        
        tasks.title = req.body.title || tasks.title;
        tasks.description = 
            req.body.description !== undefined
                ? req.body.description
                : tasks.description;

        tasks.completed =
            req.body.completed !== undefined ? req.body.completed : tasks.completed;

        const updateTask = await tasks.save();
        res.json(updateTask);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

exports. deleteTodo = async (req,res) =>{
    try{
        const tasks = await Todo.findByIdAndDelete(req.params.id);
        if(!tasks){
            return res.status(404).json({message:"Task not found"});
        }
        res.json({message : "Task deleted successfully"});
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};

exports. toggleComplete = async (req,res) =>{
    try{
        const tasks = await Todo.findById(req.params.id);
        if(!tasks){
            return res.status(404).json({message:"Task not found"});
        }
        tasks.completed = !tasks.completed;
        tasks.updatedAt = Date.now();

        const updatedTasks = await tasks.save();
        res.json(updatedTasks);
    }catch(err){
        return res.status(500).json({message: err.message});
    }
};
