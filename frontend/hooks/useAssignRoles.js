import { useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useAssignRoles() {
  const { can } = useRBAC();
  const [isLoading, setIsLoading] = useState(false);

  async function assignRoles(userId, roles) {
    if (!can(PERMISSIONS.users.update)) {
      throw new Error("Not allowed");
    }

    setIsLoading(true);

    try {
      const res = await fetch(
        `http://127.0.0.1:5500/api/users/${userId}/roles`,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ roles }),
        }
      );

      if (!res.ok) throw new Error("Failed to assign roles");

      return await res.json();
    } finally {
      setIsLoading(false);
    }
  }

  return { assignRoles, isLoading };
}
