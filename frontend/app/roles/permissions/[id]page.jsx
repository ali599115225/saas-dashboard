"use client";

import ProtectedPage from "@/components/ProtectedPage";
import { useRolePermissions } from "@/hooks/useRolePermissions";

import {
  Users,
  Shield,
  ShoppingCart,
  Package,
  Settings,
  FileText,
  BarChart3,
} from "lucide-react";

export default function RolePermissionsPage({ params }) {
  const roleId = params.id;

  const {
    groups,
    selected,
    loading,
    message,
    toggle,
    save,
  } = useRolePermissions(roleId);

  // Icons for each group
  const groupIcons = {
    "Users Management": Users,
    "Roles Management": Shield,
    "Products": Package,
    "Orders": ShoppingCart,
    "Settings": Settings,
    "Logs": FileText,
    "Dashboard": BarChart3,
  };

  return (
    <ProtectedPage permission="manage_permissions">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Manage Permissions</h1>

        {message && (
          <div className="mb-4 p-3 bg-green-600 text-white rounded">
            {message}
          </div>
        )}

        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <>
              {groups.map((group) => {
                const Icon = groupIcons[group.group];

                return (
                  <div key={group.group} className="mb-6">
                    <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
                      <Icon size={20} className="text-blue-600" />
                      {group.group}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {group.permissions.map((p) => (
                        <label
                          key={p.name}
                          className="flex items-center gap-3 p-3 border rounded dark:border-gray-700"
                        >
                          <input
                            type="checkbox"
                            checked={selected.includes(p.name)}
                            onChange={() => toggle(p.name)}
                          />
                          <div>
                            <p className="font-semibold">{p.name}</p>
                            <p className="text-sm text-gray-500">
                              {p.description}
                            </p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}

              <button
                className="mt-6 px-4 py-2 bg-blue-600 text-white rounded"
                onClick={save}
              >
                Save Permissions
              </button>
            </>
          )}
        </div>
      </div>
    </ProtectedPage>
  );
}
