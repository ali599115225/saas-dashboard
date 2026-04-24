// frontend/src/components/Sidebar.jsx

import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Sidebar() {
  const location = useLocation();
  const { theme } = useContext(ThemeContext);

  const linkStyle = (path) => ({
    padding: "15px 20px",
    display: "block",
    textDecoration: "none",
    color: location.pathname === path ? "#fff" : "#ccc",
    background: location.pathname === path ? "#333" : "transparent",
    marginBottom: "5px",
    borderRadius: "6px",
  });

  return (
    <div
      className="sidebar"
      style={{
        width: "240px",
        background: theme === "dark" ? "#1a1a1a" : "#1e1e1e",
        color: "#fff",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2 style={{ marginBottom: "30px", textAlign: "center" }}>لوحة التحكم</h2>

      <Link to="/dashboard" style={linkStyle("/dashboard")}>
        📊 الإحصائيات
      </Link>

      <Link to="/users" style={linkStyle("/users")}>
        👥 المستخدمين
      </Link>

      <Link to="/settings" style={linkStyle("/settings")}>
        ⚙️ الإعدادات
      </Link>
    </div>
  );
}
