import React, { useRef, useEffect } from "react";
import {
  Chart as ChartJS,
  LineController,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  LineController,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const placeholderData = {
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

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top",
    },
    title: {
      display: true,
      text: "Dashboard Overview",
    },
  },
  scales: {
    y: {
      beginAtZero: true,
    },
  },
};

const Chart = () => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  // New key per mount so Strict Mode remount gets a fresh canvas (avoids "canvas already in use")
  const canvasKey = useRef("chart-" + Math.random().toString(36).slice(2));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    chartRef.current = new ChartJS(ctx, {
      type: "line",
      data: placeholderData,
      options: chartOptions,
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, []);

  return (
    <div
      className="chart-container"
      style={{ width: "100%", minHeight: "320px", padding: "1rem" }}
    >
      <canvas key={canvasKey.current} ref={canvasRef} />
    </div>
  );
};

export default Chart;
