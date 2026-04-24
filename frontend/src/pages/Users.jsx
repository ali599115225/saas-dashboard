// frontend/src/pages/Users.jsx

import { useEffect, useState } from "react";
import { getUsers, deleteUser, updateUser } from "../services/adminService";
import { toast } from "react-toastify";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 5 });

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [sort, setSort] = useState("");

  const [editUser, setEditUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", role: "" });

  useEffect(() => {
    loadUsers();
  }, [meta.page, roleFilter, sort]);

  const loadUsers = async () => {
    const data = await getUsers({
      page: meta.page,
      limit: meta.limit,
      role: roleFilter || undefined,
      sort: sort || undefined,
    });

    setUsers(data.data);
    setMeta((prev) => ({ ...prev, total: data.total }));
  };

  const handleDelete = async (id) => {
    if (!confirm("هل أنت متأكد من الحذف؟")) return;
    await deleteUser(id);
    toast.success("تم حذف المستخدم بنجاح");
    loadUsers();
  };

  const openEdit = (user) => {
    setEditUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      role: user.role,
    });
  };

  const handleUpdate = async () => {
    await updateUser(editUser.id, editForm);
    toast.success("تم تحديث بيانات المستخدم");
    setEditUser(null);
    loadUsers();
  };

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(meta.total / meta.limit);

  return (
    <div style={{ padding: "40px" }}>
      <h1>إدارة المستخدمين</h1>

      <input
        type="text"
        placeholder="بحث..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", width: "300px", marginBottom: "20px" }}
      />

      <div style={{ marginBottom: "20px" }}>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        >
          <option value="">كل الأدوار</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="">بدون فرز</option>
          <option value="name_asc">الاسم ↑</option>
          <option value="name_desc">الاسم ↓</option>
        </select>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f5f5f5" }}>
            <th style={th}>#</th>
            <th style={th}>الاسم</th>
            <th style={th}>البريد</th>
            <th style={th}>الدور</th>
            <th style={th}>إجراءات</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((u) => (
            <tr key={u.id}>
              <td style={td}>{u.id}</td>
              <td style={td}>{u.name}</td>
              <td style={td}>{u.email}</td>
              <td style={td}>{u.role}</td>
              <td style={td}>
                <button style={btnEdit} onClick={() => openEdit(u)}>
                  تعديل
                </button>
                <button style={btnDelete} onClick={() => handleDelete(u.id)}>
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "20px" }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setMeta((prev) => ({ ...prev, page: i + 1 }))}
            style={{
              padding: "8px 12px",
              marginRight: "5px",
              background: meta.page === i + 1 ? "#333" : "#ddd",
              color: meta.page === i + 1 ? "#fff" : "#000",
              border: "none",
              cursor: "pointer",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {editUser && (
        <div style={modal}>
          <div style={modalContent}>
            <h3>تعديل المستخدم</h3>

            <label>الاسم</label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              style={input}
            />

            <label>البريد</label>
            <input
              type="email"
              value={editForm.email}
              onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
              style={input}
            />

            <label>الدور</label>
            <select
              value={editForm.role}
              onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
              style={input}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>

            <button style={btnSave} onClick={handleUpdate}>
              حفظ
            </button>
            <button style={btnCancel} onClick={() => setEditUser(null)}>
              إلغاء
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const th = { padding: "12px", borderBottom: "1px solid #ddd" };
const td = { padding: "12px", borderBottom: "1px solid #eee" };

const btnEdit = {
  padding: "6px 12px",
  marginRight: "10px",
  background: "#4b7bec",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

const btnDelete = {
  padding: "6px 12px",
  background: "#eb3b5a",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

const modal = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalContent = {
  background: "#fff",
  padding: "20px",
  width: "400px",
  borderRadius: "8px",
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  border: "1px solid #ccc",
};

const btnSave = {
  padding: "10px",
  background: "#2ecc71",
  color: "#fff",
  border: "none",
  width: "100%",
  marginBottom: "10px",
  cursor: "pointer",
};

const btnCancel = {
  padding: "10px",
  background: "#aaa",
  color: "#fff",
  border: "none",
  width: "100%",
  cursor: "pointer",
};
