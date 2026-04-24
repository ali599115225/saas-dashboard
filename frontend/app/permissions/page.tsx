"use client";

import ProtectedPage from "@/components/ProtectedPage";

export default function PermissionsPage() {
  return (
    <ProtectedPage permission="manage_permissions">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Permissions Management</h1>

        {/* جدول الصلاحيات */}
        <div className="p-4 bg-white dark:bg-gray-800 shadow rounded">
          <h2 className="text-xl font-semibold mb-4">Permissions List</h2>
          <p className="text-gray-600 dark:text-gray-300">
            هنا سيظهر جدول الصلاحيات أو أي كومبوننت خاص بك.
          </p>
        </div>
      </div>
    </ProtectedPage>
  );
}
