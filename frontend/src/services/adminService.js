// frontend/src/services/adminService.js

import api from "../api/axios";

export const getUsers = async (params) => {
  const res = await api.get("/admin/users", { params });
  return res.data;
};

export const deleteUser = async (id) => {
  const res = await api.delete(`/admin/users/${id}`);
  return res.data;
};

export const updateUser = async (id, data) => {
  const res = await api.put(`/admin/users/${id}`, data);
  return res.data;
};
