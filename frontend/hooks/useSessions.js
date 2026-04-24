"use client";

import { useEffect, useState } from "react";
import {
  fetchMySessions,
  revokeSession,
  revokeAllSessions,
} from "@/lib/sessionsApi";

export function useSessions() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetchMySessions();
    if (res.success) {
      setItems(res.data);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleRevoke(id) {
    if (!confirm("Terminate this session?")) return;
    setLoading(true);
    const res = await revokeSession(id);
    setMessage(res.message);
    await load();
    setLoading(false);
  }

  async function handleRevokeAll() {
    if (!confirm("Terminate all sessions?")) return;
    setLoading(true);
    const res = await revokeAllSessions();
    setMessage(res.message);
    await load();
    setLoading(false);
  }

  return {
    items,
    loading,
    message,
    load,
    handleRevoke,
    handleRevokeAll,
  };
}
