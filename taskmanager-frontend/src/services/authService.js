import API from "../api/axiosConfig";

// Login API
export const loginUser = async (userData) => {

    const response = await API.post("/api/auth/login", userData);

    return response.data;
};

// Register API
export const registerUser = async (userData) => {

    const response = await API.post("/api/auth/register", userData);

    return response.data;
};