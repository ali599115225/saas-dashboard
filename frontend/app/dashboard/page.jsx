"use client";

import ProtectedPage from "@/components/ProtectedPage";
import { useDashboard } from "@/hooks/useDashboard";
import UsersMonthlyChart from "@/components/charts/UsersMonthlyChart";
import OrdersMonthlyChart from "@/components/charts/OrdersMonthlyChart";
import Skeleton from "@/components/ui/Skeleton";

export default function DashboardPage() {
  const { counts, latestUsers, latestLogs, monthlyStats, loading } = useDashboard();

  return (
    <ProtectedPage permission="view_dashboard">
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        {/* كروت العدادات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          
          {/* Users */}
          <div className="p-5 rounded-xl border shadow-sm bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800">
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
              Users
            </h2>
            {loading ? (
              <Skeleton className="mt-3 h-7 w-20" />
            ) : (
              <p className="mt-2 text-3xl font-bold">{counts?.users ?? 0}</p>
            )}
          </div>

          {/* Orders */}
          <div className="p-5 rounded-xl border shadow-sm bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800">
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
              Orders
            </h2>
            {loading ? (
              <Skeleton className="mt-3 h-7 w-20" />
            ) : (
              <p className="mt-2 text-3xl font-bold">{counts?.orders ?? 0}</p>
            )}
          </div>

          {/* Products */}
          <div className="p-5 rounded-xl border shadow-sm bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800">
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400">
              Products
            </h2>
            {loading ? (
              <Skeleton className="mt-3 h-7 w-20" />
            ) : (
              <p className="mt-2 text-3xl font-bold">{counts?.products ?? 0}</p>
            )}
          </div>
        </div>

        {/* آخر المستخدمين */}
        <div className="p-5 rounded-xl border shadow-sm mb-6 bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800">
          <h2 className="text-lg font-semibold mb-3">Latest Users</h2>

          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-4 w-56" />
              <Skeleton className="h-4 w-40" />
            </div>
          ) : latestUsers?.length ? (
            latestUsers.map((u) => (
              <p key={u.id} className="text-sm text-gray-600 dark:text-gray-300">
                {u.name} — {u.email}
              </p>
            ))
          ) : (
            <p className="text-sm text-gray-500">No users found.</p>
          )}
        </div>

        {/* آخر السجلات */}
        <div className="p-5 rounded-xl border shadow-sm mb-6 bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800">
          <h2 className="text-lg font-semibold mb-3">Latest Logs</h2>

          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-64" />
              <Skeleton className="h-4 w-52" />
              <Skeleton className="h-4 w-60" />
            </div>
          ) : latestLogs?.length ? (
            latestLogs.map((log) => (
              <p key={log.id} className="text-sm text-gray-600 dark:text-gray-300">
                {log.action} — {log.user?.name}
              </p>
            ))
          ) : (
            <p className="text-sm text-gray-500">No logs found.</p>
          )}
        </div>

        {/* الرسوم البيانية */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          
          {/* Users Chart */}
          <div className="p-5 rounded-xl border shadow-sm bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800">
            {loading ? (
              <Skeleton className="h-40 w-full" />
            ) : (
              <UsersMonthlyChart data={monthlyStats} />
            )}
          </div>

          {/* Orders Chart */}
          <div className="p-5 rounded-xl border shadow-sm bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-800">
            {loading ? (
              <Skeleton className="h-40 w-full" />
            ) : (
              <OrdersMonthlyChart />
            )}
          </div>
        </div>
      </div>
    </ProtectedPage>
  );
}
