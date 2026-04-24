"use client";

import useUsers from "@/hooks/useUsers";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";

export default function UsersTable({ onSelectUser }) {
  const { users, isLoading } = useUsers();
  const { can } = useRBAC();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="border rounded-lg bg-white dark:bg-gray-900 p-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500">
            <th className="py-2">Name</th>
            <th className="py-2">Email</th>
            <th className="py-2">Role</th>
            <th className="py-2">Status</th>
            <th className="py-2 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="border-t cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
              onClick={() => onSelectUser(user.id)}
            >
              <td className="py-3">{user.name}</td>
              <td>{user.email}</td>
              <td>{user.roleName}</td>
              <td>{user.status}</td>

              <td className="text-right">
                {can(PERMISSIONS.users.update) && (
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
