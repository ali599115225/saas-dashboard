"use client";

import { useState, useEffect } from "react";

export default function NewPasswordPage() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEmail(params.get("email") || "");
    setCode(params.get("code") || "");
  }, []);

  const submit = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reset-password/reset`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code, newPassword: password }),
    });

    const data = await res.json();
    setMsg(data.message);

    if (data.success) {
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Set New Password</h1>

        <input
          type="password"
          placeholder="New password"
          className="w-full border p-2 rounded mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={submit}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Update Password
        </button>

        {msg && <p className="mt-4 text-sm text-green-600">{msg}</p>}
      </div>
    </div>
  );
}
