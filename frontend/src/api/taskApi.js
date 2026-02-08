const API_URL = "http://localhost:3000/api/v1/todos";

export const fetchTaskApi = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error("❌ Fetch error:", error);
    return [];
  }
};

export const createTaskApi = async (task) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },  // ✅ Fixed typo
    body: JSON.stringify(task),
  });
  if (!response.ok) throw new Error("Failed to create task");
  return response.json();
};

export const updateTaskApi = async (_id, updates) => {
  const response = await fetch(`${API_URL}/${_id}`, {  // ✅ Fixed URL
    method: "PUT",
    headers: { "Content-Type": "application/json" },  // ✅ Fixed typo
    body: JSON.stringify(updates),
  });
  if (!response.ok) throw new Error("Failed to update task");
  return response.json();
};

export const deleteTaskApi = async (_id) => {
  const response = await fetch(`${API_URL}/${_id}`, {  // ✅ Fixed URL
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete task");
  return true;
};

// NOTE: Your backend doesn't have /toggle endpoint!
// You need to use PUT to update completed status
export const toggleTaskApi = async (_id, completed) => {
  const response = await fetch(`${API_URL}/${_id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });
  if (!response.ok) throw new Error("Failed to toggle task");
  return response.json();
};