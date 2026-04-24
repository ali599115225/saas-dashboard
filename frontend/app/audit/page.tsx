"use client";

import ProtectedPage from "@/components/ProtectedPage";
import { useAudit } from "@/hooks/useAudit";
import DiffViewer from "@/components/DiffViewer";
import { useState } from "react";

export default function AuditPage() {
  const { items, loading } = useAudit();
  const [selected, setSelected] = useState(null);

  return (
    <ProtectedPage permission="audit.view">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Audit Trail</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* List */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold mb-4">Changes</h2>

              <div className="max-h-[600px] overflow-y-auto">
                {items.map((i) => (
                  <div
                    key={i.id}
                    className="border-b dark:border-gray-800 p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={() => setSelected(i)}
                  >
                    <p className="font-semibold">
                      {i.action.toUpperCase()} — {i.tableName} #{i.recordId}
                    </p>
                    <p className="text-xs text-gray-500">
                      {i.user ? `${i.user.name} (${i.user.email})` : "System"}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(i.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Diff Viewer */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold mb-4">Details</h2>

              {selected ? (
                <DiffViewer before={selected.before} after={selected.after} />
              ) : (
                <p className="text-gray-500">Select a record to view changes.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </ProtectedPage>
  );
}
