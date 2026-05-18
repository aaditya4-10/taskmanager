import API from "../api/axiosConfig";

// Get all tasks
export const getTasks = async () => {
    const response = await API.get("/api/tasks");
    return response.data;
};

// Create task
export const createTask = async (taskData) => {
    const response = await API.post("/api/tasks", taskData);
    return response.data;
};

// Delete task
export const deleteTask = async (id) => {
     await API.delete(`/api/tasks/${id}`);
   
};

// Update task
export const updateTask = async (id, taskData) => {
    const response = await API.put(`/api/tasks/${id}`, taskData);
    return response.data;
};