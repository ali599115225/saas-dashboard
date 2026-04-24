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
    password: "",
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
    setForm({ name: "", email: "", password: "", roleId: "" });
    setModalOpen(true);
  }

  function openEditModal(user) {
    setEditUser(user);
    setForm({
      name: user.name,
      email: user.email,
      password: "",
      roleId: user.roleId || "",
    });
    setModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (editUser) {
      await api.put(`/admin/users/${editUser.id}`, {
        name: form.name,
        email: form.email,
        roleId: form.roleId,
      });
    } else {
      await api.post(`/admin/users`, form);
    }

    setModalOpen(false);
    fetchUsers();
  }

  async function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) return;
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
            <th className="border px-2 py-1 text-left">Role ID</th>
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

            {!editUser && (
              <div>
                <label className="block text-sm mb-1">Password</label>
                <input
                  type="password"
                  className="w-full border rounded px-3 py-2"
                  value={form.password}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm mb-1">Role ID</label>
              <input
                type="number"
                className="w-full border rounded px-3 py-2"
                value={form.roleId}
                onChange={(e) =>
                  setForm((f) => ({ ...f, roleId: e.target.value }))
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
                {editUser ? "Save" : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function RolesPage() {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editRole, setEditRole] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    permissionIds: [],
  });

  async function fetchData() {
    const [rolesRes, permsRes] = await Promise.all([
      api.get("/admin/roles"),
      api.get("/admin/permissions"),
    ]);

    setRoles(rolesRes.data.roles);
    setPermissions(permsRes.data.permissions);
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  }, []);

  function openAddModal() {
    setEditRole(null);
    setForm({ name: "", description: "", permissionIds: [] });
    setModalOpen(true);
  }

  function openEditModal(role) {
    setEditRole(role);
    setForm({
      name: role.name,
      description: role.description || "",
      permissionIds: role.Permissions?.map((p) => p.id) || [],
    });
    setModalOpen(true);
  }

  function togglePermission(id) {
    setForm((prev) => {
      const exists = prev.permissionIds.includes(id);
      if (exists) {
        return {
          ...prev,
          permissionIds: prev.permissionIds.filter((x) => x !== id),
        };
      }
      return { ...prev, permissionIds: [...prev.permissionIds, id] };
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      name: form.name,
      description: form.description,
      permissionIds: form.permissionIds,
    };

    if (editRole) {
      await api.put(`/admin/roles/${editRole.id}`, payload);
    } else {
      await api.post("/admin/roles", payload);
    }

    setModalOpen(false);
    fetchData();
  }

  async function deleteRole(id) {
    if (!confirm("Are you sure you want to delete this role?")) return;
    await api.delete(`/admin/roles/${id}`);
    fetchData();
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Roles</h2>
        <button
          onClick={openAddModal}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Add Role
        </button>
      </div>

      <table className="w-full bg-white border">
        <thead>
          <tr className="bg-slate-100">
            <th className="border px-2 py-1 text-left">ID</th>
            <th className="border px-2 py-1 text-left">Name</th>
            <th className="border px-2 py-1 text-left">Description</th>
            <th className="border px-2 py-1 text-left">Permissions</th>
            <th className="border px-2 py-1 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((r) => (
            <tr key={r.id}>
              <td className="border px-2 py-1">{r.id}</td>
              <td className="border px-2 py-1">{r.name}</td>
              <td className="border px-2 py-1">{r.description}</td>
              <td className="border px-2 py-1">
                {r.Permissions?.map((p) => p.name).join(", ")}
              </td>
              <td className="border px-2 py-1 space-x-2">
                <button
                  onClick={() => openEditModal(r)}
                  className="px-2 py-1 bg-yellow-500 text-white rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteRole(r.id)}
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
            className="bg-white p-6 rounded shadow w-full max-w-lg space-y-4 max-h-[80vh] overflow-auto"
          >
            <h3 className="text-lg font-bold">
              {editRole ? "Edit Role" : "Add Role"}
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

            <div>
              <label className="block text-sm mb-1">Permissions</label>
              <div className="border rounded p-2 max-h-48 overflow-auto space-y-1">
                {permissions.map((p) => (
                  <label key={p.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={form.permissionIds.includes(p.id)}
                      onChange={() => togglePermission(p.id)}
                    />
                    <span>{p.name}</span>
                  </label>
                ))}
              </div>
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
                {editRole ? "Save" : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
