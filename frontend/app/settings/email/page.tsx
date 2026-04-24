"use client";

import { useState, useEffect } from "react";
import { fetchSettings, saveSettings } from "@/lib/settingsApi";

export default function EmailSettingsPage() {
  const [settings, setSettings] = useState({});
  const [testEmail, setTestEmail] = useState("");

  useEffect(() => {
    fetchSettings().then((res) => setSettings(res.data));
  }, []);

  const save = () => {
    saveSettings(settings);
  };

  const sendTest = async () => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/email/test`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to: testEmail }),
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">SMTP Settings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <input
          className="border p-2 rounded"
          placeholder="SMTP Host"
          value={settings.smtpHost || ""}
          onChange={(e) => setSettings({ ...settings, smtpHost: e.target.value })}
        />

        <input
          className="border p-2 rounded"
          placeholder="SMTP Port"
          value={settings.smtpPort || ""}
          onChange={(e) => setSettings({ ...settings, smtpPort: e.target.value })}
        />

        <select
          className="border p-2 rounded"
          value={settings.smtpSecure || "false"}
          onChange={(e) => setSettings({ ...settings, smtpSecure: e.target.value })}
        >
          <option value="false">Not Secure (TLS)</option>
          <option value="true">Secure (SSL)</option>
        </select>

        <input
          className="border p-2 rounded"
          placeholder="SMTP User"
          value={settings.smtpUser || ""}
          onChange={(e) => setSettings({ ...settings, smtpUser: e.target.value })}
        />

        <input
          className="border p-2 rounded"
          placeholder="SMTP Password"
          type="password"
          value={settings.smtpPass || ""}
          onChange={(e) => setSettings({ ...settings, smtpPass: e.target.value })}
        />

        <input
          className="border p-2 rounded"
          placeholder="From Email"
          value={settings.smtpFrom || ""}
          onChange={(e) => setSettings({ ...settings, smtpFrom: e.target.value })}
        />
      </div>

      <button
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        onClick={save}
      >
        Save Settings
      </button>

      <div className="mt-10">
        <h2 className="text-xl font-bold mb-2">Send Test Email</h2>

        <input
          className="border p-2 rounded w-64"
          placeholder="Email address"
          value={testEmail}
          onChange={(e) => setTestEmail(e.target.value)}
        />

        <button
          className="ml-3 px-4 py-2 bg-green-600 text-white rounded"
          onClick={sendTest}
        >
          Send Test
        </button>
      </div>
    </div>
  );
}
