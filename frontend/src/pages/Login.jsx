// frontend/src/pages/Login.jsx

import { useState } from "react";
import { login } from "../services/authService";
import { toast } from "react-toastify";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await login(email, password);
      localStorage.setItem("user", JSON.stringify(res.user));
      toast.success("تم تسجيل الدخول بنجاح");
      window.location.href = "/";
    } catch (err) {
      toast.error(err.response?.data?.message || "خطأ في تسجيل الدخول");
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "80px auto" }}>
      <h2>تسجيل الدخول</h2>

      <form onSubmit={handleLogin}>
        <label>البريد الإلكتروني</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <label>كلمة المرور</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            background: "#333",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          {loading ? "جاري الدخول..." : "دخول"}
        </button>
      </form>
    </div>
  );
}
