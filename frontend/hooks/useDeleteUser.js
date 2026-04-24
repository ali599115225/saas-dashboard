import { useState } from "react";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function useDeleteUser() {
  const { can } = useRBAC();
  const [isLoading, setIsLoading] = useState(false);

  async function deleteUser(userId) {
    if (!can(PERMISSIONS.users.delete)) {
      throw new Error("Not allowed");
    }

    setIsLoading(true);

    try {
      const res = await fetch(`http://127.0.0.1:5500/api/users/${userId}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to delete user");

      return true;
    } finally {
      setIsLoading(false);
    }
  }

  return { deleteUser, isLoading };
}
