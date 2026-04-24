"use client";

import { useState, useEffect } from "react";
import useAssignRoles from "@/hooks/useAssignRoles";
import useUserRoles from "@/hooks/useUserRoles";

const ALL_ROLES = ["admin", "manager", "editor", "viewer"];

export default function AssignRolesModal({ open, onClose, userId }) {
  const { assignRoles, isLoading } = useAssignRoles();
  const { roles } = useUserRoles(userId || "");
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    if (open) setSelected(roles);
  }, [open, roles]);

  if (!open || !userId) return null;

  function toggle(role) {
    setSelected((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  }

  async function handleSave() {
    await assignRoles(userId, selected);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-lg">
        <h2 className="text-lg font-bold mb-4">Assign Roles</h2>

        <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto mb-4 text-sm">
          {ALL_ROLES.map((role) => (
            <label key={role} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selected.includes(role)}
                onChange={() => toggle(role)}
              />
              <span>{role}</span>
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
