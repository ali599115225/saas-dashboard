"use client";

import { Bell } from "lucide-react";
import { useNotifications } from "@/hooks/useNotifications";
import { useState } from "react";

export default function NotificationsDropdown() {
  const { items, unread, mark, markAll } = useNotifications();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        className="relative p-2"
        onClick={() => setOpen(!open)}
      >
        <Bell size={22} />
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs px-1 rounded-full">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-900 shadow-lg rounded-xl p-3 z-50">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold">Notifications</h3>
            <button
              className="text-xs text-blue-600"
              onClick={markAll}
            >
              Mark all as read
            </button>
          </div>

          <div className="max-h-64 overflow-y-auto">
            {items.length ? (
              items.map((n) => (
                <div
                  key={n.id}
                  className={`p-2 border-b dark:border-gray-700 cursor-pointer ${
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
              <p className="text-sm text-gray-500">No notifications</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
