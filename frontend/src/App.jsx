import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import FilterButtons from "./components/FilterButtons";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import Stats from "./components/Stats";
import {
  fetchTaskApi,
  createTaskApi,
  updateTaskApi,
  deleteTaskApi,
  toggleTaskApi,
} from "./api/taskApi";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);

  // 🔹 Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTaskApi();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log("❌ Error fetching tasks:", err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔹 Create task
  const createTask = async (taskData) => {
    try {
      const res = await createTaskApi(taskData);
      if (res) {
        setTasks(prevTasks => [...prevTasks, res]);
      }
      setShowForm(false);
    } catch (err) {
      console.log("❌ Error creating task:", err);
    }
  };

  // 🔹 Update task
  const updateTask = async (id, updates) => {
    try {
      const res = await updateTaskApi(id, updates);
      if (res) {
        setTasks(prevTasks => prevTasks.map((t) => (t._id === id ? res : t)));
      }
      setEditingTask(null);
    } catch (err) {
      console.log("❌ Error updating task:", err);
    }
  };

  // 🔹 Delete task
  const deleteTask = async (id) => {
    try {
      await deleteTaskApi(id);
      setTasks(prevTasks => prevTasks.filter((t) => t._id !== id));
    } catch (err) {
      console.log("❌ Error deleting task:", err);
    }
  };

  // 🔹 Toggle completion - UPDATED: removed completed parameter
  const toggleTask = async (id) => {
    try {
      const updatedTask = await toggleTaskApi(id);
      if (updatedTask) {
        setTasks(prevTasks => prevTasks.map((t) => (t._id === id ? updatedTask : t)));
      }
    } catch (err) {
      console.log("❌ Error toggling task:", err);
    }
  };

  // 🔹 Filter logic - SAFE version
  const filteredTasks = tasks.filter((task) => {
    if (!task || !task._id) return false;
    if (filter === "completed") return task.completed === true;
    if (filter === "pending") return task.completed === false;
    return true;
  });

  // 🔹 Stats - SAFE version
  const stats = {
    total: tasks.filter(t => t && t._id).length,
    completed: tasks.filter(t => t && t.completed === true).length,
    pending: tasks.filter(t => t && t.completed === false).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        <Stats total={stats.total} completed={stats.completed} pending={stats.pending} />

        {/* Add New Task Button */}
        <div className="flex justify-end mb-4">
          <button
            className="px-4 py-2 bg-green-700 text-white rounded-lg shadow-lg hover:bg-green-900 transition"
            onClick={() => setShowForm(true)}
          >
            + Add New Task
          </button>
        </div>

        <FilterButtons filter={filter} setFilter={setFilter} />

        <TaskList
          tasks={filteredTasks}
          loading={loading}
          editingTask={editingTask}
          setEditingTask={setEditingTask}
          updateTask={updateTask}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />
      </div>

      {/* Add Task Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="w-full max-w-3xl px-8">
            <TaskForm onCancel={() => setShowForm(false)} onSave={createTask} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;