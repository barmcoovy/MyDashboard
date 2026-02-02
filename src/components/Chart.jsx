import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: "top" },
    title: { display: true, text: "Dashboard Overview" },
  },
  scales: {
    y: { beginAtZero: true },
  },
};

const data = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
  datasets: [
    {
      label: "Revenue",
      data: [3200, 4100, 3800, 5200, 4800, 6100, 5900],
      borderColor: "rgb(99, 102, 241)",
      backgroundColor: "rgba(99, 102, 241, 0.2)",
      fill: true,
      tension: 0.3,
    },
    {
      label: "Visitors",
      data: [1200, 1900, 1500, 2200, 2100, 2800, 2600],
      borderColor: "rgb(34, 197, 94)",
      backgroundColor: "rgba(34, 197, 94, 0.2)",
      fill: true,
      tension: 0.3,
    },
  ],
};

const Chart = () => {
  return (
    <div style={{ width: "100%", height: "320px" }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default Chart;
