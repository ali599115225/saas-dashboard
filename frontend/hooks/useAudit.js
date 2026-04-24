"use client";

import { useState, useEffect } from "react";
import { fetchAudit } from "@/lib/auditApi";

export function useAudit() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetchAudit();
    if (res.success) setItems(res.data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  return { items, loading };
}
