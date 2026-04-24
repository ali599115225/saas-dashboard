"use client";

import { useState } from "react";
import useUserRoles from "@/hooks/useUserRoles";
import { useRBAC, PERMISSIONS } from "@/lib/rbac";
import EditUserModal from "./EditUserModal";
import AssignRolesModal from "./AssignRolesModal";
import DeleteUserModal from "./DeleteUserModal";

export default function UserDetailsDrawer({ userId, onClose }) {
  const { can } = useRBAC();
  const [tab, setTab] = useState("overview");
  const [openEdit, setOpenEdit] = useState(false);
  const [openAssign, setOpenAssign] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const { roles, isLoading } = useUserRoles(userId || "");

  if (!userId) return null;

  return (
    <div className="fixed top-0 right-0 w-[420px] h-full bg-white dark:bg-gray-900 shadow-xl border-l z-50 p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">User Details</h2>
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
          onClick={() => setTab("roles")}
          className={tab === "roles" ? "font-bold border-b-2 border-blue-600" : ""}
        >
          Roles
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
            Basic information and actions for this user.
          </p>

          {can(PERMISSIONS.users.update) && (
            <button
              onClick={() => setOpenEdit(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
            >
              Edit User
            </button>
          )}

          {can(PERMISSIONS.users.delete) && (
            <button
              onClick={() => setOpenDelete(true)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm"
            >
              Delete User
            </button>
          )}
        </div>
      )}

      {tab === "roles" && (
        <div className="space-y-4">
          <h3 className="font-bold text-sm">Assigned Roles</h3>

          {isLoading ? (
            <p className="text-gray-500 text-sm">Loading...</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {roles.map((role) => (
                <li key={role} className="text-gray-700 dark:text-gray-300">
                  {role}
                </li>
              ))}
            </ul>
          )}

          {can(PERMISSIONS.users.update) && (
            <button
              onClick={() => setOpenAssign(true)}
              className="px-3 py-1 bg-blue-600 text-white rounded-lg text-xs"
            >
              Assign Roles
            </button>
          )}
        </div>
      )}

      {tab === "activity" && (
        <p className="text-gray-500 text-sm">Activity logs will be here…</p>
      )}

      <EditUserModal open={openEdit} onClose={() => setOpenEdit(false)} userId={userId} />
      <AssignRolesModal open={openAssign} onClose={() => setOpenAssign(false)} userId={userId} />
      <DeleteUserModal open={openDelete} onClose={() => setOpenDelete(false)} userId={userId} />
    </div>
  );
}
