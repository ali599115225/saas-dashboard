"use client";

import { useState } from "react";
import ProtectedPage from "@/components/ProtectedPage";
import { PERMISSIONS } from "@/lib/rbac";
import RolesTable from "@/components/roles/RolesTable";
import AddRoleModal from "@/components/roles/AddRoleModal";
import RoleDetailsDrawer from "@/components/roles/RoleDetailsDrawer";

export default function RolesPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [openAddModal, setOpenAddModal] = useState(false);

  return (
    <ProtectedPage required={PERMISSIONS.roles.view}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Roles</h1>

          <button
            onClick={() => setOpenAddModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
          >
            Add Role
          </button>
        </div>

        <RolesTable onSelectRole={setSelectedRole} />

        <AddRoleModal open={openAddModal} onClose={() => setOpenAddModal(false)} />

        <RoleDetailsDrawer
          roleId={selectedRole}
          onClose={() => setSelectedRole(null)}
        />
      </div>
    </ProtectedPage>
  );
}
