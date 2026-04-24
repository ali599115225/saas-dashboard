import { useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useDeleteRole() {
  const { can } = useRBAC();
  const [isLoading, setIsLoading] = useState(false);

  async function deleteRole(roleId) {
    if (!can(PERMISSIONS.roles.manage)) {
      throw new Error("Not allowed");
    }

    setIsLoading(true);

    try {
      const res = await fetch(`http://127.0.0.1:5500/api/roles/${roleId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to delete role");

      return true;
    } finally {
      setIsLoading(false);
    }
  }

  return { deleteRole, isLoading };
}
