"use client";

import { useState, useEffect } from "react";
import useAssignPermissions from "@/hooks/useAssignPermissions";
import useRolePermissions from "@/hooks/useRolePermissions";

const ALL_PERMISSIONS = [
  "users.view",
  "users.create",
  "users.update",
  "users.delete",
  "roles.view",
  "roles.manage",
  "products.view",
  "products.manage",
  "orders.view",
  "orders.manage",
  "logs.view",
  "settings.view",
  "settings.manage",
];

export default function AssignPermissionsModal({ open, onClose, roleId }) {
  const { assignPermissions, isLoading } = useAssignPermissions();
  const { permissions } = useRolePermissions(roleId || "");
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    if (open) setSelected(permissions);
  }, [open, permissions]);

  if (!open || !roleId) return null;

  function toggle(perm) {
    setSelected((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  }

  async function handleSave() {
    await assignPermissions(roleId, selected);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-lg">
        <h2 className="text-lg font-bold mb-4">Assign Permissions</h2>

        <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto mb-4 text-sm">
          {ALL_PERMISSIONS.map((perm) => (
            <label key={perm} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selected.includes(perm)}
                onChange={() => toggle(perm)}
              />
              <span>{perm}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-2 border rounded-lg">
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            {isLoading ? "Saving…" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
