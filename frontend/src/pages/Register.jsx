// frontend/src/pages/Register.jsx

import { useState } from "react";
import { register } from "../services/authService";
import { toast } from "react-toastify";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await register(form);
      localStorage.setItem("user", JSON.stringify(res.user));
      toast.success("تم إنشاء الحساب بنجاح");
      window.location.href = "/";
    } catch (err) {
      toast.error(err.response?.data?.message || "خطأ في إنشاء الحساب");
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "80px auto" }}>
      <h2>إنشاء حساب جديد</h2>

      <form onSubmit={handleRegister}>
        <label>الاسم</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <label>البريد الإلكتروني</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <label>كلمة المرور</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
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
          {loading ? "جاري إنشاء الحساب..." : "إنشاء حساب"}
        </button>
      </form>
    </div>
  );
}
