"use client";

import { useState, useEffect } from "react";
import { fetchErrors } from "@/lib/errorsApi";

export function useErrors() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetchErrors();
    if (res.success) setItems(res.data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  return { items, loading };
}
