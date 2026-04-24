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

export default function OrdersMonthlyChart() {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const dummyOrders = [5,12,9,15,20,18,25,22,30,28,35,40];

  const chartData = {
    labels: months,
    datasets: [
      {
        label: "Orders per Month",
        data: dummyOrders,
        borderColor: "#10b981",
        backgroundColor: "rgba(16,185,129,0.3)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 shadow rounded">
      <h2 className="text-xl font-semibold mb-4">Monthly Orders</h2>
      <Line data={chartData} height={120} />
    </div>
  );
}
