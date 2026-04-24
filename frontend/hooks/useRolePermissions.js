import { useEffect, useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useRolePermissions(roleId) {
  const { can } = useRBAC();
  const [permissions, setPermissions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!roleId) return;

    if (!can(PERMISSIONS.roles.manage)) {
      setPermissions([]);
      setIsLoading(false);
      return;
    }

    async function fetchRolePermissions() {
      try {
        const res = await fetch(
          `http://127.0.0.1:5500/api/roles/${roleId}/permissions`,
          { credentials: "include" }
        );

        const data = await res.json();
        setPermissions(data);
      } catch {
        setPermissions([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRolePermissions();
  }, [roleId, can]);

  return { permissions, isLoading };
}
