"use client";

import { useEffect, useState } from "react";

export default function EmailLogsPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/email/logs`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setLogs(data.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Email Logs</h1>

      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
        {logs.map((log) => (
          <div
            key={log.id}
            className="border-b dark:border-gray-800 py-3"
          >
            <p className="font-semibold">{log.subject}</p>
            <p className="text-sm text-gray-500">{log.to}</p>
            <p
              className={`text-xs mt-1 ${
                log.status === "sent" ? "text-green-600" : "text-red-600"
              }`}
            >
              {log.status}
            </p>
            {log.error && (
              <pre className="text-xs text-red-500 mt-1">{log.error}</pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
