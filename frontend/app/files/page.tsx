"use client";

import ProtectedPage from "@/components/ProtectedPage";

const mockFiles = [
  { id: 1, name: "file1.pdf", size: "1.2 MB", type: "PDF" },
  { id: 2, name: "image1.jpg", size: "800 KB", type: "Image" },
];

export default function FilesPage() {
  return (
    <ProtectedPage permission="view_files">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Files</h1>

        <div className="mb-4 flex items-center gap-3">
          <input
            placeholder="Search files..."
            className="px-3 py-2 text-sm rounded-lg border bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800 dark:text-gray-100"
          />
          <select className="px-3 py-2 text-sm rounded-lg border bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800 dark:text-gray-100">
            <option>All</option>
            <option>PDF</option>
            <option>Image</option>
          </select>
        </div>

        <div className="overflow-x-auto rounded-xl border bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Size</th>
                <th className="px-4 py-2 text-left">Type</th>
              </tr>
            </thead>
            <tbody>
              {mockFiles.map((f) => (
                <tr key={f.id} className="border-t border-gray-100 dark:border-gray-800">
                  <td className="px-4 py-2">{f.name}</td>
                  <td className="px-4 py-2">{f.size}</td>
                  <td className="px-4 py-2">{f.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ProtectedPage>
  );
}
