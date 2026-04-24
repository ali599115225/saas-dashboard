"use client";

import { useEffect, useState } from "react";

const translations = {
  en: {
    title: "Assign Role to User",
    selectUser: "Select User",
    selectRole: "Select Role",
    save: "Save Changes",
    searchUsers: "Search users...",
    searchRoles: "Search roles...",
    language: "العربية",
    success: "Role updated successfully",
  },
  ar: {
    title: "ربط المستخدمين بالأدوار",
    selectUser: "اختر المستخدم",
    selectRole: "اختر الدور",
    save: "حفظ التغييرات",
    searchUsers: "بحث عن مستخدم...",
    searchRoles: "بحث عن دور...",
    language: "English",
    success: "تم تحديث دور المستخدم بنجاح",
  },
};

export default function AssignUserRolePage() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const t = translations[lang];

  const [users, setUsers] = useState<any[]>([]);
  const [roles, setRoles] = useState<any[]>([]);

  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [selectedRole, setSelectedRole] = useState<number | null>(null);

  const [searchUser, setSearchUser] = useState("");
  const [searchRole, setSearchRole] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(searchUser.toLowerCase())
  );

  const filteredRoles = roles.filter((r) =>
    r.name.toLowerCase().includes(searchRole.toLowerCase())
  );

  // جلب المستخدمين
  const fetchUsers = async () => {
    const res = await fetch("http://127.0.0.1:5500/api/users");
    const data = await res.json();
    setUsers(data);
  };

  // جلب الأدوار
  const fetchRoles = async () => {
    const res = await fetch("http://127.0.0.1:5500/api/roles");
    const data = await res.json();
    setRoles(data);
  };

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, []);

  // عند اختيار مستخدم
  const handleUserChange = (id: number) => {
    setSelectedUser(id);
    const user = users.find((u) => u.id === id);
    setSelectedRole(user?.role_id || null);
  };

  // حفظ التغييرات
  const saveChanges = async () => {
    if (!selectedUser || !selectedRole) return;

    setSaving(true);

    await fetch(`http://127.0.0.1:5500/api/users/${selectedUser}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role_id: selectedRole }),
    });

    setSaving(false);
    alert(t.success);
  };

  return (
    <div
      className={`p-6 transition-all ${
        lang === "ar" ? "text-right" : "text-left"
      }`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t.title}</h1>

        <button
          onClick={() => setLang(lang === "ar" ? "en" : "ar")}
          className="px-4 py-2 bg-gray-200 rounded shadow"
        >
          {t.language}
        </button>
      </div>

      {/* Users Section */}
      <div className="rounded-xl shadow-2xl backdrop-blur-xl bg-white/50 border border-white/30 p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">{t.selectUser}</h2>

        <input
          type="text"
          placeholder={t.searchUsers}
          className="p-3 border rounded w-full mb-4 shadow-sm"
          onChange={(e) => setSearchUser(e.target.value)}
        />

        <div className="max-h-60 overflow-y-auto">
          {filteredUsers.map((u) => (
            <label
              key={u.id}
              className="flex items-center gap-3 p-3 bg-white/60 backdrop-blur rounded-lg shadow mb-2 cursor-pointer"
            >
              <input
                type="radio"
                name="selectedUser"
                checked={selectedUser === u.id}
                onChange={() => handleUserChange(u.id)}
              />
              <span>{u.name} — {u.email}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Roles Section */}
      {selectedUser && (
        <div className="rounded-xl shadow-2xl backdrop-blur-xl bg-white/50 border border-white/30 p-6">
          <h2 className="text-xl font-bold mb-4">{t.selectRole}</h2>

          <input
            type="text"
            placeholder={t.searchRoles}
            className="p-3 border rounded w-full mb-4 shadow-sm"
            onChange={(e) => setSearchRole(e.target.value)}
          />

          <div className="max-h-60 overflow-y-auto">
            {filteredRoles.map((r) => (
              <label
                key={r.id}
                className="flex items-center gap-3 p-3 bg-white/60 backdrop-blur rounded-lg shadow mb-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="selectedRole"
                  checked={selectedRole === r.id}
                  onChange={() => setSelectedRole(r.id)}
                />
                <span>{r.name}</span>
              </label>
            ))}
          </div>

          {/* Save Button */}
          <div className="flex justify-end mt-6">
            <button
              onClick={saveChanges}
              disabled={saving}
              className={`px-6 py-3 rounded-lg shadow text-white ${
                saving ? "bg-gray-400" : "bg-blue-600"
              }`}
            >
              {saving ? "Saving..." : t.save}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
