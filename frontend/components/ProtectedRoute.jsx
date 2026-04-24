// frontend/src/components/ProtectedRoute.jsx

import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // أثناء تحميل بيانات المستخدم
  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>جاري التحميل...</div>;
  }

  // إذا المستخدم غير مسجل دخول
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // إذا مسجل دخول → اعرض الصفحة
  return children;
}
