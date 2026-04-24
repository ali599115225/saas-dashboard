import { useAuth } from "@/context/AuthContext";

export const PERMISSIONS = {
  users: {
    view: "users.view",
    create: "users.create",
    update: "users.update",
    delete: "users.delete",
  },
  roles: {
    view: "roles.view",
    create: "roles.create",
    update: "roles.update",
    delete: "roles.delete",
  },
};

export function useRBAC() {
  const { user } = useAuth();

  function can(permission: string) {
    if (!user) return false;
    return user.permissions.includes(permission);
  }

  function hasRole(role: string) {
    if (!user) return false;
    return user.roles.includes(role);
  }

  return { user, can, hasRole };
}
