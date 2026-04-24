"use client";

import ProtectedPage from "@/components/ProtectedPage";

const mockLogs = [
  { id: 1, action: "User logged in", user: "Admin", date: "2026-04-22" },
  { id: 2, action: "File uploaded", user: "User One", date: "2026-04-22" },
];

export default function LogsPage() {
  return (
    <ProtectedPage permission="view_logs">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Logs</h1>

        <div className="mb-4 flex items-center gap-3">
          <input
            placeholder="Search logs..."
            className="px-3 py-2 text-sm rounded-lg border bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800 dark:text-gray-100"
          />
          <select className="px-3 py-2 text-sm rounded-lg border bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800 dark:text-gray-100">
            <option>All</option>
            <option>Login</option>
            <option>Upload</option>
          </select>
        </div>

        <div className="overflow-x-auto rounded-xl border bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-2 text-left">Action</th>
                <th className="px-4 py-2 text-left">User</th>
                <th className="px-4 py-2 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {mockLogs.map((log) => (
                <tr key={log.id} className="border-t border-gray-100 dark:border-gray-800">
                  <td className="px-4 py-2">{log.action}</td>
                  <td className="px-4 py-2">{log.user}</td>
                  <td className="px-4 py-2">{log.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ProtectedPage>
  );
}
