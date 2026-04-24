// frontend/src/components/AdminRoute.jsx

import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>جاري التحميل...</div>;
  }

  // إذا المستخدم غير موجود أو ليس Admin
  if (!user || user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
