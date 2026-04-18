const API_URL = "http://localhost:5000/api/v1/todos";

export const fetchTaskApi = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const result = await response.json();
    return result.success ? result.data : [];
  } catch (error) {
    console.error("❌ Fetch error:", error);
    return [];
  }
};

export const createTaskApi = async (task) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  const result = await response.json();
  return result.success ? result.data : null;
};

export const updateTaskApi = async (_id, updates) => {
  const response = await fetch(`${API_URL}/${_id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  const result = await response.json();
  return result.success ? result.data : null;
};

export const deleteTaskApi = async (_id) => {
  const response = await fetch(`${API_URL}/${_id}`, {
    method: "DELETE",
  });
  const result = await response.json();
  return result.success;
};

// UPDATED: toggleTaskApi - uses PATCH method, no body needed
export const toggleTaskApi = async (_id) => {
  const response = await fetch(`${API_URL}/${_id}/toggle`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
  });
  const result = await response.json();
  return result.success ? result.data : null;
};