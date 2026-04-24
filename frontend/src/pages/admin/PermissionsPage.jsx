import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function PermissionsPage() {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editPermission, setEditPermission] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  async function fetchPermissions() {
    const { data } = await api.get("/admin/permissions");
    setPermissions(data.permissions);
    setLoading(false);
  }

  useEffect(() => {
    fetchPermissions();
  }, []);

  function openAddModal() {
    setEditPermission(null);
    setForm({ name: "", description: "" });
    setModalOpen(true);
  }

  function openEditModal(p) {
    setEditPermission(p);
    setForm({ name: p.name, description: p.description || "" });
    setModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (editPermission) {
      await api.put(`/admin/permissions/${editPermission.id}`, form);
    } else {
      await api.post("/admin/permissions", form);
    }

    setModalOpen(false);
    fetchPermissions();
  }

  async function deletePermission(id) {
    if (!confirm("Are you sure you want to delete this permission?")) return;
    await api.delete(`/admin/permissions/${id}`);
    fetchPermissions();
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Permissions</h2>
        <button
          onClick={openAddModal}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Add Permission
        </button>
      </div>

      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-slate-100">
            <th className="border px-2 py-1 text-left">ID</th>
            <th className="border px-2 py-1 text-left">Name</th>
            <th className="border px-2 py-1 text-left">Description</th>
            <th className="border px-2 py-1 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {permissions.map((p) => (
            <tr key={p.id}>
              <td className="border px-2 py-1">{p.id}</td>
              <td className="border px-2 py-1">{p.name}</td>
              <td className="border px-2 py-1">{p.description}</td>
              <td className="border px-2 py-1 space-x-2">
                <button
                  onClick={() => openEditModal(p)}
                  className="px-2 py-1 bg-yellow-500 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deletePermission(p.id)}
                  className="px-2 py-1 bg-red-600 text-white rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded shadow w-full max-w-md space-y-4"
          >
            <h3 className="text-lg font-bold">
              {editPermission ? "Edit Permission" : "Add Permission"}
            </h3>

            <div>
              <label className="block text-sm mb-1">Name</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Description</label>
              <input
                type="text"
                className="w-full border rounded px-3 py-2"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
              />
            </div>

            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-3 py-1 bg-gray-400 text-white rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 bg-green-600 text-white rounded"
              >
                {editPermission ? "Save" : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
