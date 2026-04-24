"use client";

import { useState, useEffect } from "react";
import {
  fetchNotifications,
  markNotification,
  markAllNotifications,
} from "@/lib/notificationsApi";

export function useNotifications() {
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);

  async function load() {
    const res = await fetchNotifications();
    if (res.success) {
      setItems(res.data);
      setUnread(res.data.filter((n) => !n.read).length);
    }
  }

  async function mark(id) {
    await markNotification(id);
    await load();
  }

  async function markAll() {
    await markAllNotifications();
    await load();
  }

  useEffect(() => {
    load();
  }, []);

  return { items, unread, load, mark, markAll };
}
