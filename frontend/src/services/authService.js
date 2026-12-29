import axios from "axios";

const API_URL = "http://localhost:5000/api/auth/";

export const registerUser = async (newUser) => {
  try {
    const response = await axios.post(`${API_URL}register`, newUser);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Registration failed"
    );
  }
};

export const loginUser = async (user) => {
  try {
    const response = await axios.post(`${API_URL}login`, user);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Login failed"
    );
  }
};

// Fetch logged-in user's profile from backend
export const getMyProfile = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(`${API_URL}profile`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Unable to fetch profile"
    );
  }
};