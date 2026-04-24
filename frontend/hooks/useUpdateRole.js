import { useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useUpdateRole() {
  const { can } = useRBAC();
  const [isLoading, setIsLoading] = useState(false);

  async function updateRole(roleId, payload) {
    if (!can(PERMISSIONS.roles.manage)) {
      throw new Error("Not allowed");
    }

    setIsLoading(true);

    try {
      const res = await fetch(`http://127.0.0.1:5500/api/roles/${roleId}`, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to update role");

      return await res.json();
    } finally {
      setIsLoading(false);
    }
  }

  return { updateRole, isLoading };
}
