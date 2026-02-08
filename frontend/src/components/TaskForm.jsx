import React, { useState } from "react";
import { X, Plus } from "lucide-react";

function TaskForm({ onCancel, onSave }) {  // ✅ Add onSave prop
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title, description });
    setTitle("");
    setDescription("");
  };
  
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Add New Task</h2>
        <button className="text-gray-400 hover:text-red-500 transition" onClick={onCancel}>
          <X size={26} />
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Task title........" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-emerald-500 text-white"
            required
          />
          
          <textarea 
            placeholder="Task Description (optional)" 
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
            rows="4"
          />
          
          <div className="flex gap-3">
            <button 
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:from-green-500 hover:to-emerald-500 transition"
            >
              <Plus size={20} /> Add Task
            </button>
            
            <button 
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-700 text-gray-300 py-3 rounded-lg hover:bg-gray-600 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;