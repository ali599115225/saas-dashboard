import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    roleId: "",
  });

  async function fetchUsers() {
    const { data } = await api.get("/admin/users");
    setUsers(data.users);
    setLoading(false);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  function openAddModal() {
    setEditUser(null);
    setForm({ name: "", email: "", roleId: "" });
    setModalOpen(true);
  }

  function openEditModal(user) {
    setEditUser(user);
    setForm({
      name: user.name,
      email: user.email,
      roleId: user.roleId,
    });
    setModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (editUser) {
      await api.put(`/admin/users/${editUser.id}`, form);
    } else {
      await api.post(`/admin/users`, form);
    }

    setModalOpen(false);
    fetchUsers();
  }

  async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user")) return;
    await api.delete(`/admin/users/${id}`);
    fetchUsers();
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Users</h2>
        <button
          onClick={openAddModal}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Add User
        </button>
      </div>

      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-slate-100">
            <th className="border px-2 py-1 text-left">ID</th>
            <th className="border px-2 py-1 text-left">Name</th>
            <th className="border px-2 py-1 text-left">Email</th>
            <th className="border px-2 py-1 text-left">Role</th>
            <th className="border px-2 py-1 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td className="border px-2 py-1">{u.id}</td>
              <td className="border px-2 py-1">{u.name}</td>
              <td className="border px-2 py-1">{u.email}</td>
              <td className="border px-2 py-1">{u.roleId}</td>
              <td className="border px-2 py-1 space-x-2">
                <button
                  onClick={() => openEditModal(u)}
                  className="px-2 py-1 bg-yellow-500 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteUser(u.id)}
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
              {editUser ? "Edit User" : "Add User"}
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
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                className="w-full border rounded px-3 py-2"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Role ID</label>
              <input
                type="number"
                className="w-full border rounded px-3 py-2"
                value={form.roleId}
                onChange={(e) =>
                  setForm((f) => ({ ...f, roleId: e.target.value }))
                }
                required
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
                {editUser ? "Save" : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
