import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-slate-900 text-white p-4 space-y-4">
        <h1 className="text-xl font-bold mb-4">Admin Dashboard</h1>
        <nav className="space-y-2">
          <Link to="/admin/users" className="block hover:underline">Users</Link>
          <Link to="/admin/roles" className="block hover:underline">Roles</Link>
          <Link to="/admin/permissions" className="block hover:underline">Permissions</Link>
        </nav>
      </aside>
      <main className="flex-1 bg-slate-100">
        <header className="flex justify-between items-center p-4 bg-white border-b">
          <div>Welcome, {user?.name}</div>
          <button
            onClick={logout}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            Logout
          </button>
        </header>
        <div className="p-4">{children}</div>
      </main>
    </div>
  );
}
