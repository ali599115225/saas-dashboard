// frontend/src/components/Navbar.jsx

import useAuth from "../hooks/useAuth";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      style={{
        height: "60px",
        background: theme === "dark" ? "#222" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h3>مرحبًا يا {user?.name}</h3>

      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <button
          onClick={toggleTheme}
          style={{
            padding: "8px 12px",
            background: theme === "dark" ? "#444" : "#eee",
            border: "none",
            cursor: "pointer",
            borderRadius: "6px",
          }}
        >
          {theme === "dark" ? "☀️ وضع النهار" : "🌙 وضع الليل"}
        </button>

        <img
          src="https://ui-avatars.com/api/?name=Admin"
          alt="avatar"
          style={{ width: "40px", height: "40px", borderRadius: "50%" }}
        />
      </div>
    </div>
  );
}
