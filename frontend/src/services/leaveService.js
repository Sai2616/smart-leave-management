
import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Employee

export const applyLeave = async (leaveData) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(
    `${API_URL}/leaves/apply`,
    leaveData,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const getMyLeaves = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/leaves/my`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const getMyLeaveStats = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/leaves/stats`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

// Admin

export const getAllLeaves = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/leaves/all`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const getAdminStats = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API_URL}/leaves/admin/stats`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export const approveLeave = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(
    `${API_URL}/leaves/approve/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const rejectLeave = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(
    `${API_URL}/leaves/reject/${id}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};
