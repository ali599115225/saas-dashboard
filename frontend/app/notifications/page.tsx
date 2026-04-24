"use client";

import ProtectedPage from "@/components/ProtectedPage";
import { useNotifications } from "@/hooks/useNotifications";

export default function NotificationsPage() {
  const { items, mark, markAll } = useNotifications();

  return (
    <ProtectedPage>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Notifications</h1>

        <button
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
          onClick={markAll}
        >
          Mark All as Read
        </button>

        <div className="bg-white dark:bg-gray-900 rounded-xl shadow overflow-hidden">
          {items.length ? (
            items.map((n) => (
              <div
                key={n.id}
                className={`p-4 border-b dark:border-gray-800 cursor-pointer ${
                  !n.read ? "bg-blue-50 dark:bg-gray-800" : ""
                }`}
                onClick={() => mark(n.id)}
              >
                <p className="font-semibold">{n.title}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {n.message}
                </p>
                <p className="text-xs text-gray-400">
                  {new Date(n.createdAt).toLocaleString()}
                </p>
              </div>
            ))
          ) : (
            <p className="p-4 text-gray-500">No notifications found.</p>
          )}
        </div>
      </div>
    </ProtectedPage>
  );
}
