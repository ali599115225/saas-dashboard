"use client";

import ProtectedPage from "@/components/ProtectedPage";
import { useOrders } from "@/hooks/useOrders";
import { useState } from "react";

export default function OrdersPage() {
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
  } = useOrders();

  const [form, setForm] = useState({
    id: null,
    userId: "",
    productId: "",
    quantity: "",
    status: "pending",
  });

  function resetForm() {
    setForm({
      id: null,
      userId: "",
      productId: "",
      quantity: "",
      status: "pending",
    });
  }

  function onEdit(o) {
    setForm({
      id: o.id,
      userId: o.userId,
      productId: o.productId,
      quantity: o.quantity,
      status: o.status,
    });
  }

  async function onSubmit(e) {
    e.preventDefault();
    const data = {
      userId: Number(form.userId),
      productId: Number(form.productId),
      quantity: Number(form.quantity),
      status: form.status,
    };
    if (form.id) await handleUpdate(form.id, data);
    else await handleCreate(data);
    resetForm();
  }

  return (
    <ProtectedPage permission="view_orders">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Orders</h1>

        {message && (
          <div className="mb-4 p-3 bg-green-600 text-white rounded">
            {message}
          </div>
        )}

        {/* Top bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <input
            className="w-full md:w-1/3 p-2 rounded bg-gray-100 dark:bg-gray-800"
            placeholder="Filter by status (pending, paid, canceled...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <form
            onSubmit={onSubmit}
            className="flex flex-wrap gap-2 items-center"
          >
            <input
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
              placeholder="User ID"
              value={form.userId}
              onChange={(e) => setForm({ ...form, userId: e.target.value })}
              required
            />
            <input
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
              placeholder="Product ID"
              value={form.productId}
              onChange={(e) =>
                setForm({ ...form, productId: e.target.value })
              }
              required
            />
            <input
              type="number"
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
              placeholder="Quantity"
              value={form.quantity}
              onChange={(e) =>
                setForm({ ...form, quantity: e.target.value })
              }
              required
            />
            <select
              className="p-2 rounded bg-gray-100 dark:bg-gray-800"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="canceled">Canceled</option>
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
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Product</th>
                <th className="p-3 text-left">Quantity</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Created</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items?.length ? (
                items.map((o) => (
                  <tr
                    key={o.id}
                    className="border-b border-gray-100 dark:border-gray-800"
                  >
                    <td className="p-3">{o.id}</td>
                    <td className="p-3">
                      {o.User ? `${o.User.name} (${o.User.email})` : o.userId}
                    </td>
                    <td className="p-3">
                      {o.Product ? o.Product.name : o.productId}
                    </td>
                    <td className="p-3">{o.quantity}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          o.status === "paid"
                            ? "bg-green-100 text-green-700"
                            : o.status === "canceled"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="p-3">
                      {new Date(o.createdAt).toLocaleString()}
                    </td>
                    <td className="p-3 flex gap-2">
                      <button
                        className="px-3 py-1 text-xs bg-yellow-500 text-white rounded"
                        onClick={() => onEdit(o)}
                      >
                        Edit
                      </button>
                      <button
                        className="px-3 py-1 text-xs bg-red-600 text-white rounded"
                        onClick={() => handleDelete(o.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="p-4" colSpan={7}>
                    No orders found.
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
