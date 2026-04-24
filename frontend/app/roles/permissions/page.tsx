"use client";

import { useEffect, useState } from "react";

const translations = {
  en: {
    title: "Role Permissions",
    selectRole: "Select Role",
    permissions: "Permissions",
    save: "Save Changes",
    search: "Search permissions...",
    noPermissions: "No permissions found",
    language: "العربية",
    success: "Permissions updated successfully",
  },
  ar: {
    title: "صلاحيات الأدوار",
    selectRole: "اختر الدور",
    permissions: "الصلاحيات",
    save: "حفظ التغييرات",
    search: "بحث في الصلاحيات...",
    noPermissions: "لا توجد صلاحيات",
    language: "English",
    success: "تم تحديث الصلاحيات بنجاح",
  },
};

export default function RolePermissionsPage() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const t = translations[lang];

  const [roles, setRoles] = useState<any[]>([]);
  const [permissions, setPermissions] = useState<any[]>([]);
  const [selectedRole, setSelectedRole] = useState<number | null>(null);
  const [rolePermissions, setRolePermissions] = useState<number[]>([]);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const filteredPermissions = permissions.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // جلب الأدوار
  const fetchRoles = async () => {
    const res = await fetch("http://127.0.0.1:5500/api/roles");
    const data = await res.json();
    setRoles(data);
  };

  // جلب الصلاحيات
  const fetchPermissions = async () => {
    const res = await fetch("http://127.0.0.1:5500/api/permissions");
    const data = await res.json();
    setPermissions(data);
  };

  // جلب صلاحيات الدور
  const fetchRolePermissions = async (roleId: number) => {
    setLoading(true);
    const res = await fetch(
      `http://127.0.0.1:5500/api/roles/${roleId}/permissions`
    );
    const data = await res.json();
    setRolePermissions(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchRoles();
    fetchPermissions();
  }, []);

  // عند اختيار دور
  const handleRoleChange = (id: number) => {
    setSelectedRole(id);
    fetchRolePermissions(id);
  };

  // عند الضغط على checkbox
  const togglePermission = (id: number) => {
    if (rolePermissions.includes(id)) {
      setRolePermissions(rolePermissions.filter((p) => p !== id));
    } else {
      setRolePermissions([...rolePermissions, id]);
    }
  };

  // حفظ التغييرات
  const saveChanges = async () => {
    if (!selectedRole) return;

    setSaving(true);

    await fetch(`http://127.0.0.1:5500/api/roles/${selectedRole}/permissions`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ permissions: rolePermissions }),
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

      {/* Select Role */}
      <div className="mb-6">
        <select
          className="p-3 border rounded shadow-sm w-1/3"
          onChange={(e) => handleRoleChange(Number(e.target.value))}
        >
          <option value="">{t.selectRole}</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex justify-center py-10">
          <div className="animate-spin h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full"></div>
        </div>
      )}

      {/* Permissions List */}
      {!loading && selectedRole && (
        <div className="rounded-xl shadow-2xl backdrop-blur-xl bg-white/50 border border-white/30 p-6">
          {/* Search */}
          <input
            type="text"
            placeholder={t.search}
            className="p-3 border rounded w-full mb-4 shadow-sm"
            onChange={(e) => setSearch(e.target.value)}
          />

          {filteredPermissions.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              {t.noPermissions}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPermissions.map((p) => (
                <label
                  key={p.id}
                  className="flex items-center gap-3 p-3 bg-white/60 backdrop-blur rounded-lg shadow"
                >
                  <input
                    type="checkbox"
                    checked={rolePermissions.includes(p.id)}
                    onChange={() => togglePermission(p.id)}
                  />
                  <span>{p.name}</span>
                </label>
              ))}
            </div>
          )}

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
