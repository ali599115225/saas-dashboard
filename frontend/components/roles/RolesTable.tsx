"use client";

import useRoles from "@/hooks/useRoles";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function RolesTable({ onSelectRole }) {
  const { roles, isLoading } = useRoles();
  const { can } = useRBAC();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="border rounded-lg bg-white dark:bg-gray-900 p-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500">
            <th className="py-2">Name</th>
            <th className="py-2">Users</th>
            <th className="py-2">Permissions</th>
            <th className="py-2 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {roles.map((role) => (
            <tr
              key={role.id}
              className="border-t cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
              onClick={() => onSelectRole(role.id)}
            >
              <td className="py-3">{role.name}</td>
              <td>{role.usersCount ?? 0}</td>
              <td>{role.permissionsCount ?? 0}</td>
              <td className="text-right">
                {can(PERMISSIONS.roles.manage) && (
                  <span className="text-blue-600 text-xs">View details</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
