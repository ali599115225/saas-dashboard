import { useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useCreateRole() {
  const { can } = useRBAC();
  const [isLoading, setIsLoading] = useState(false);

  async function createRole(payload) {
    if (!can(PERMISSIONS.roles.manage)) {
      throw new Error("Not allowed");
    }

    setIsLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5500/api/roles", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to create role");

      return await res.json();
    } finally {
      setIsLoading(false);
    }
  }

  return { createRole, isLoading };
}
