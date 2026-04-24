import { useEffect, useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useDashboard() {
  const { can } = useRBAC();
  const [stats, setStats] = useState({
    users: null,
    orders: null,
    products: null,
    logs: null,
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboard() {
      const result = {};

      if (can(PERMISSIONS.users.view)) {
        const res = await fetch("http://127.0.0.1:5500/api/dashboard/users");
        result.users = await res.json();
      }

      if (can(PERMISSIONS.orders.view)) {
        const res = await fetch("http://127.0.0.1:5500/api/dashboard/orders");
        result.orders = await res.json();
      }

      if (can(PERMISSIONS.products.view)) {
        const res = await fetch("http://127.0.0.1:5500/api/dashboard/products");
        result.products = await res.json();
      }

      if (can(PERMISSIONS.logs.view)) {
        const res = await fetch("http://127.0.0.1:5500/api/dashboard/logs");
        result.logs = await res.json();
      }

      setStats(result);
      setIsLoading(false);
    }

    fetchDashboard();
  }, [can]);

  return { stats, isLoading };
}
