import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function Graph({ salesData, title = "Sales Graph" }) {
  // salesData expected to be an object compatible with react-chartjs-2
  // fall back to a hard‑coded dataset while you wire up the API
  const defaultData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: title,
        data: [5, 10, 8, 15, 12],
        borderColor: "#5e4fa2",
        borderWidth: 2,
        tension: 0.3,
        fill: true,
        backgroundColor: (ctx) => {
          const chart = ctx.chart;
          const { ctx: c, chartArea } = chart;
          if (!chartArea) return null;
          const gradient = c.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
          gradient.addColorStop(0, "rgba(94,79,162,0.1)");
          gradient.addColorStop(1, "rgba(94,79,162,0.4)");
          return gradient;
        },
        pointBackgroundColor: "#5e4fa2",
        pointBorderColor: "#fff",
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(0,0,0,0.7)",
        titleColor: "#fff",
        bodyColor: "#fff",
        cornerRadius: 4,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#4a5568" },
      },
      y: {
        grid: { color: "rgba(200,200,200,0.2)" },
        ticks: { color: "#4a5568" },
      },
    },
  };

  return (
    <div className="relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-2xl w-full max-w-xl h-[400px] mx-auto mt-6">
      <h4 className="text-center mb-4 font-semibold text-gray-800">{title}</h4>
      <div className="h-full">
        <Line data={salesData || defaultData} options={options} />
      </div>
    </div>
  );
}
