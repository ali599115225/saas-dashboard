// frontend/src/pages/Dashboard.jsx

import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { getDashboardStats } from "../services/adminService";
import UsersChart from "../components/UsersChart";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error("Error loading stats:", err);
      }
      setLoading(false);
    };

    loadStats();
  }, []);

  if (loading) {
    return <div style={{ padding: "40px" }}>جاري تحميل البيانات...</div>;
  }

  // بيانات الرسم البياني (مثال)
  const usersChartData = {
    labels: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"],
    values: [20, 35, 50, 65, 90, 128],
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>لوحة التحكم</h1>
      <p>مرحبًا يا {user?.name}</p>

      {/* الإحصائيات */}
      <div style={{ marginTop: "20px", display: "grid", gap: "20px" }}>
        <div style={{ padding: "20px", background: "#f5f5f5" }}>
          <h3>عدد المستخدمين</h3>
          <p>{stats.users}</p>
        </div>

        <div style={{ padding: "20px", background: "#f5f5f5" }}>
          <h3>المستخدمين النشطين</h3>
          <p>{stats.activeUsers}</p>
        </div>

        <div style={{ padding: "20px", background: "#f5f5f5" }}>
          <h3>المبيعات</h3>
          <p>{stats.sales} ريال</p>
        </div>
      </div>

      {/* الرسم البياني */}
      <div style={{ marginTop: "40px", padding: "20px", background: "#fff" }}>
        <UsersChart data={usersChartData} />
      </div>
    </div>
  );
}
