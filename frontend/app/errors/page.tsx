"use client";

import ProtectedPage from "@/components/ProtectedPage";
import { useErrors } from "@/hooks/useErrors";
import ErrorViewer from "@/components/ErrorViewer";
import { useState } from "react";

export default function ErrorsPage() {
  const { items, loading } = useErrors();
  const [selected, setSelected] = useState(null);

  return (
    <ProtectedPage permission="errors.view">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Error Tracking</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* List */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold mb-4">Errors</h2>

              <div className="max-h-[600px] overflow-y-auto">
                {items.map((e) => (
                  <div
                    key={e.id}
                    className="border-b dark:border-gray-800 p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
                    onClick={() => setSelected(e)}
                  >
                    <p className="font-semibold text-red-600">
                      {e.message.slice(0, 80)}...
                    </p>
                    <p className="text-xs text-gray-500">
                      {e.route} — {e.method}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(e.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Viewer */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold mb-4">Details</h2>

              {selected ? (
                <ErrorViewer error={selected} />
              ) : (
                <p className="text-gray-500">Select an error to view details.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </ProtectedPage>
  );
}
