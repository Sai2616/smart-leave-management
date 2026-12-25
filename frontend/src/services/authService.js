import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth/';
export const registerUser = async (newUser) => {
  try {
    const response = await axios.post(`${API_URL}register`, newUser);
    return response.data;
  } catch (error) {
    console.error('Error registering user:', error.response.data.message);
  }                     
}
export const loginUser = async (user) => {
  try {
    const response = await axios.post(`${API_URL}login`, user);                             

    return response.data;
  } catch (error) {
    console.error('Error logging in user:', error.response.data.message);
  } 
}