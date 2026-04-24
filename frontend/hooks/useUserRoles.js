import { useEffect, useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useUserRoles(userId) {
  const { can } = useRBAC();
  const [roles, setRoles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    if (!can(PERMISSIONS.users.update)) {
      setRoles([]);
      setIsLoading(false);
      return;
    }

    async function fetchUserRoles() {
      try {
        const res = await fetch(
          `http://127.0.0.1:5500/api/users/${userId}/roles`,
          { credentials: "include" }
        );

        const data = await res.json();
        setRoles(data);
      } catch {
        setRoles([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchUserRoles();
  }, [userId, can]);

  return { roles, isLoading };
}
