"use client";

import { useState, useEffect } from "react";
import { fetchActivity } from "@/lib/activityApi";

export function useActivity() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetchActivity();
    if (res.success) setItems(res.data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  return { items, loading };
}
