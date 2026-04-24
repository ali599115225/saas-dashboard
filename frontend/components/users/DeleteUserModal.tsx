"use client";

import useDeleteUser from "@/hooks/useDeleteUser";

export default function DeleteUserModal({ open, onClose, userId }) {
  const { deleteUser, isLoading } = useDeleteUser();

  if (!open || !userId) return null;

  async function handleDelete() {
    await deleteUser(userId);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-md">
        <h2 className="text-lg font-bold mb-4 text-red-600">Delete User</h2>
        <p className="text-sm text-gray-600 mb-4">
          Are you sure you want to delete this user?
        </p>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-2 border rounded-lg">
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={isLoading}
            className="px-4 py-2 bg-red-600 text-white rounded-lg"
          >
            {isLoading ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
