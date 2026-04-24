import { useEffect, useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useRoles() {
  const { can } = useRBAC();
  const [roles, setRoles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!can(PERMISSIONS.roles.view)) {
      setRoles([]);
      setIsLoading(false);
      return;
    }

    async function fetchRoles() {
      try {
        const res = await fetch("http://127.0.0.1:5500/api/roles", {
          credentials: "include",
        });
        const data = await res.json();
        setRoles(data);
      } catch {
        setRoles([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRoles();
  }, [can]);

  return { roles, isLoading };
}
