// frontend/src/components/UsersChart.jsx

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function UsersChart({ data }) {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: "عدد المستخدمين",
        data: data.values,
        borderColor: "#4b7bec",
        backgroundColor: "rgba(75, 123, 236, 0.3)",
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "نمو المستخدمين" },
    },
  };

  return <Line data={chartData} options={options} />;
}
