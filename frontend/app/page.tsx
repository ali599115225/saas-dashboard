"use client";

import { useState } from "react";
import ProtectedPage from "@/components/ProtectedPage";
import { PERMISSIONS } from "@/lib/rbac";
import UsersTable from "@/components/users/UsersTable";
import AddUserModal from "@/components/users/AddUserModal";
import UserDetailsDrawer from "@/components/users/UserDetailsDrawer";

export default function UsersPage() {
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [openAddModal, setOpenAddModal] = useState(false);

  return (
    <ProtectedPage required={PERMISSIONS.users.view}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Users</h1>

          <button
            onClick={() => setOpenAddModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm"
          >
            Add User
          </button>
        </div>

        <UsersTable onSelectUser={setSelectedUser} />

        <AddUserModal open={openAddModal} onClose={() => setOpenAddModal(false)} />

        <UserDetailsDrawer
          userId={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      </div>
    </ProtectedPage>
  );
}
