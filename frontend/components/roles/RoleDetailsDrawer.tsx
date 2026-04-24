"use client";

import { useState } from "react";
import useRolePermissions from "@/hooks/useRolePermissions";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";
import EditRoleModal from "./EditRoleModal";
import AssignPermissionsModal from "./AssignPermissionsModal";
import DeleteRoleModal from "./DeleteRoleModal";

export default function RoleDetailsDrawer({ roleId, onClose }) {
  const { can } = useRBAC();
  const [tab, setTab] = useState("overview");
  const [openEdit, setOpenEdit] = useState(false);
  const [openAssign, setOpenAssign] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const { permissions, isLoading } = useRolePermissions(roleId || "");

  if (!roleId) return null;

  return (
    <div className="fixed top-0 right-0 w-[420px] h-full bg-white dark:bg-gray-900 shadow-xl border-l z-50 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Role Details</h2>
        <button onClick={onClose} className="text-gray-500 text-sm">
          Close
        </button>
      </div>

      <div className="flex gap-4 border-b mb-4 text-sm">
        <button
          onClick={() => setTab("overview")}
          className={tab === "overview" ? "font-bold border-b-2 border-blue-600" : ""}
        >
          Overview
        </button>
        <button
          onClick={() => setTab("permissions")}
          className={tab === "permissions" ? "font-bold border-b-2 border-blue-600" : ""}
        >
          Permissions
        </button>
        <button
          onClick={() => setTab("users")}
          className={tab === "users" ? "font-bold border-b-2 border-blue-600" : ""}
        >
          Users
        </button>
        <button
          onClick={() => setTab("activity")}
          className={tab === "activity" ? "font-bold border-b-2 border-blue-600" : ""}
        >
          Activity
        </button>
      </div>

      {tab === "overview" && (
        <div className="space-y-4">
          <p className="text-gray-600 text-sm">
            Basic information and high-level actions for this role.
          </p>

          {can(PERMISSIONS.roles.manage) && (
            <div className="flex gap-2">
              <button
                onClick={() => setOpenEdit(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
              >
                Edit Role
              </button>
              <button
                onClick={() => setOpenDelete(true)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm"
              >
                Delete Role
              </button>
            </div>
          )}
        </div>
      )}

      {tab === "permissions" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm">Permissions</h3>
            {can(PERMISSIONS.roles.manage) && (
              <button
                onClick={() => setOpenAssign(true)}
                className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs"
              >
                Assign
              </button>
            )}
          </div>

          {isLoading ? (
            <p className="text-gray-500 text-sm">Loading...</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {permissions.map((perm) => (
                <li key={perm} className="text-gray-700 dark:text-gray-300">
                  {perm}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {tab === "users" && (
        <p className="text-gray-500 text-sm">Users attached to this role…</p>
      )}

      {tab === "activity" && (
        <p className="text-gray-500 text-sm">Activity logs will be here…</p>
      )}

      <EditRoleModal open={openEdit} onClose={() => setOpenEdit(false)} roleId={roleId} />
      <AssignPermissionsModal open={openAssign} onClose={() => setOpenAssign(false)} roleId={roleId} />
      <DeleteRoleModal open={openDelete} onClose={() => setOpenDelete(false)} roleId={roleId} />
    </div>
  );
}
