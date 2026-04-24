import { useEffect, useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useOrders() {
  const { can } = useRBAC();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!can(PERMISSIONS.orders.view)) {
      setOrders([]);
      setIsLoading(false);
      return;
    }

    async function fetchOrders() {
      try {
        const res = await fetch("http://127.0.0.1:5500/api/orders", {
          credentials: "include",
        });
        const data = await res.json();
        setOrders(data);
      } catch {
        setOrders([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchOrders();
  }, [can]);

  return { orders, isLoading };
}
