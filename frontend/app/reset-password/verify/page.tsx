"use client";

import { useState } from "react";

export default function VerifyResetPage() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");

  const submit = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reset-password/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code }),
    });

    const data = await res.json();
    setMsg(data.message);

    if (data.success) {
      window.location.href = `/reset-password/new?email=${email}&code=${code}`;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Verify Code</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="6-digit code"
          className="w-full border p-2 rounded mb-4"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button
          onClick={submit}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Verify Code
        </button>

        {msg && <p className="mt-4 text-sm text-green-600">{msg}</p>}
      </div>
    </div>
  );
}
