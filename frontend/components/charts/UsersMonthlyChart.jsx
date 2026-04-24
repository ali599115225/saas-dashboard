"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function UsersMonthlyChart({ data }) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const chartData = {
    labels: months,
    datasets: [
      {
        label: "Users per Month",
        data: months.map((_, i) => {
          const found = data?.find((m) => Number(m.month) === i + 1);
          return found ? Number(found.count) : 0;
        }),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.3)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 shadow rounded">
      <h2 className="text-xl font-semibold mb-4">Monthly Users</h2>
      <Line data={chartData} height={120} />
    </div>
  );
}
