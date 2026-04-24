import { useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useAssignPermissions() {
  const { can } = useRBAC();
  const [isLoading, setIsLoading] = useState(false);

  async function assignPermissions(roleId, permissions) {
    if (!can(PERMISSIONS.roles.manage)) {
      throw new Error("Not allowed");
    }

    setIsLoading(true);

    try {
      const res = await fetch(
        `http://127.0.0.1:5500/api/roles/${roleId}/permissions`,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ permissions }),
        }
      );

      if (!res.ok) throw new Error("Failed to assign permissions");

      return await res.json();
    } finally {
      setIsLoading(false);
    }
  }

  return { assignPermissions, isLoading };
}
