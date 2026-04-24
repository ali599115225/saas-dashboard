import { useEffect, useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useUsers() {
  const { can } = useRBAC();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!can(PERMISSIONS.users.view)) {
      setUsers([]);
      setIsLoading(false);
      return;
    }

    async function fetchUsers() {
      try {
        const res = await fetch("http://127.0.0.1:5500/api/users", {
          credentials: "include",
        });
        const data = await res.json();
        setUsers(data);
      } catch {
        setUsers([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchUsers();
  }, [can]);

  return { users, isLoading };
}
