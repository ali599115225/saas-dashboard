import { useEffect, useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useLogs() {
  const { can } = useRBAC();
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!can(PERMISSIONS.logs.view)) {
      setLogs([]);
      setIsLoading(false);
      return;
    }

    async function fetchLogs() {
      try {
        const res = await fetch("http://127.0.0.1:5500/api/logs", {
          credentials: "include",
        });
        const data = await res.json();
        setLogs(data);
      } catch {
        setLogs([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchLogs();
  }, [can]);

  return { logs, isLoading };
}
