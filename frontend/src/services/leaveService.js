import api from "./api";

// Employee
export const applyLeave = async (leaveData) => {
  const response = await api.post("/leaves/apply", leaveData);
  return response.data;
};

export const getMyLeaves = async () => {
  const response = await api.get("/leaves/my");
  return response.data;
};

export const getMyLeaveStats = async () => {                                                                   
  const response = await api.get("/leaves/stats");
  return response.data;
};

// Admin
export const getAllLeaves = async () => {
  const response = await api.get("/leaves/all");
  return response.data;
};

export const getAdminStats = async () => {
  const response = await api.get("/leaves/admin/stats");
  return response.data;
};      

export const approveLeave = async (id) => {
  const response = await api.put(`/leaves/approve/${id}`);
  return response.data;
};

export const rejectLeave = async (id) => {
  const response = await api.put(`/leaves/reject/${id}`);
  return response.data;
};      
        