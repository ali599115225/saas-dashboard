"use client";

import { useState } from "react";
import useCreateRole from "@/hooks/useCreateRole";

export default function AddRoleModal({ open, onClose }) {
  const { createRole, isLoading } = useCreateRole();
  const [name, setName] = useState("");

  if (!open) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    await createRole({ name });
    setName("");
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-md">
        <h2 className="text-lg font-bold mb-4">Add Role</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="Role Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div className="flex justify-end gap-2">
            <button onClick={onClose} type="button" className="px-3 py-2 border rounded-lg">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              {isLoading ? "Saving…" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
