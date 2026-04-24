"use client";

import ProtectedPage from "@/components/ProtectedPage";
import { useSessions } from "@/hooks/useSessions";

export default function SessionsPage() {
  const {
    items,
    loading,
    message,
    handleRevoke,
    handleRevokeAll,
  } = useSessions();

  return (
    <ProtectedPage permission="view_dashboard">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Active Sessions</h1>

        {message && (
          <div className="mb-4 p-3 bg-green-600 text-white rounded">
            {message}
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-500">
            Manage your active sessions across devices.
          </p>
          <button
            onClick={handleRevokeAll}
            className="px-4 py-2 bg-red-600 text-white rounded text-sm"
            disabled={loading}
          >
            Terminate All Sessions
          </button>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-xl shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">IP</th>
                <th className="p-3 text-left">Device / Browser</th>
                <th className="p-3 text-left">Created</th>
                <th className="p-3 text-left">Expires</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items?.length ? (
                items.map((s) => (
                  <tr
                    key={s.id}
                    className="border-b border-gray-100 dark:border-gray-800"
                  >
                    <td className="p-3">{s.id}</td>
                    <td className="p-3">{s.ip || "-"}</td>
                    <td className="p-3">
                      <span className="block max-w-xs truncate">
                        {s.userAgent || "Unknown"}
                      </span>
                    </td>
                    <td className="p-3">
                      {new Date(s.createdAt).toLocaleString()}
                    </td>
                    <td className="p-3">
                      {new Date(s.expiresAt).toLocaleString()}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          s.isRevoked
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {s.isRevoked ? "Revoked" : "Active"}
                      </span>
                    </td>
                    <td className="p-3">
                      {!s.isRevoked && (
                        <button
                          className="px-3 py-1 text-xs bg-red-600 text-white rounded"
                          onClick={() => handleRevoke(s.id)}
                          disabled={loading}
                        >
                          Terminate
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-4" colSpan={7}>
                    No sessions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </ProtectedPage>
  );
}
