// frontend/src/services/authService.js

import api from "../api/axios";

// تسجيل الدخول
export const login = async (email, password) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
};

// إنشاء حساب جديد
export const register = async (data) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

// جلب بيانات المستخدم
export const getProfile = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};


// تسجيل الخروج
export const logout = async () => {
  const res = await api.post("/auth/logout");
  return res.data;
};
