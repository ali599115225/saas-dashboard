"use client";

import ProtectedPage from "@/components/ProtectedPage";
import { useProducts } from "@/hooks/useProducts";
import { useState } from "react";

export default function ProductsPage() {
  const {
    items,
    meta,
    search,
    setSearch,
    loading,
    message,
    handleCreate,
    handleUpdate,
    handleDelete,
    load,
  } = useProducts();

  const [form, setForm] = useState({
    id: null,
    name: "",
    price: "",
    stock: "",
    status: "active",
  });

  function resetForm() {
    setForm({ id: null, name: "", price: "", stock: "", status: "active" });
  }

  function onEdit(p) {
    setForm({
      id: p.id,
      name: p.name,
      price: p.price,
      stock: p.stock,
      status: p.status,
    });
  }

  async function onSubmit(e) {
    e.preventDefault();
    const data = {
      name: form.name,
      price: Number(form.price),
      stock: Number(form.stock),
      status: form.status,
    };
    if (form.id) await handleUpdate(form.id, data);
    else await handleCreate(data);
    resetForm();
  }

  return (
    <ProtectedPage permission="view_products">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Products</h1>

        {message && (
          <div className="mb-4 p-3 bg-green-600 text-white rounded">
            {message}
          </div>
        )}

        {/* Top bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <input
            className="w-full md:w-1/3 p-2 rounded bg-gray-100 dark:bg-gray-800"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <form
            onSubmit={onSubmit}
            className="flex flex-wrap gap-2 items-center"
          >
            <input
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              type="number"
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              required
            />
            <input
              type="number"
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
              placeholder="Stock"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              required
            />
            <select
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
              disabled={loading}
            >
              {form.id ? "Update" : "Create"}
            </button>

            {form.id && (
              <button
                type="button"
                className="px-3 py-2 bg-gray-500 text-white rounded"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-900 rounded shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-left">Stock</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items?.length ? (
                items.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-gray-100 dark:border-gray-800"
                  >
                    <td className="p-3">{p.name}</td>
                    <td className="p-3">{p.price}</td>
                    <td className="p-3">{p.stock}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          p.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="p-3 flex gap-2">
                      <button
                        className="px-3 py-1 text-xs bg-yellow-500 text-white rounded"
                        onClick={() => onEdit(p)}
                      >
                        Edit
                      </button>
                      <button
                        className="px-3 py-1 text-xs bg-red-600 text-white rounded"
                        onClick={() => handleDelete(p.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-4" colSpan={5}>
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center gap-3 mt-4">
          <button
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
            disabled={meta.page <= 1}
            onClick={() => load(meta.page - 1)}
          >
            Prev
          </button>
          <span>
            Page {meta.page} / {meta.pages}
          </span>
          <button
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
            disabled={meta.page >= meta.pages}
            onClick={() => load(meta.page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </ProtectedPage>
  );
}
