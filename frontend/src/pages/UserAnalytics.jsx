import { useEffect, useState } from "react";
import axios from "axios";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Line, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend
);

function UserAnalytics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/attendance/my",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setData(res.data);
    };

    fetchData();
  }, []);

  const totalDays = data.length;

  const totalHours = data.reduce(
    (sum, item) => sum + Number(item.workingHours || 0),
    0
  );

  const avgHours =
    totalDays > 0 ? (totalHours / totalDays).toFixed(2) : 0;

  // BAR DATA
  const barData = {
    labels: data.map((item) => item.date),
    datasets: [
      {
        label: "Working Hours",
        data: data.map((item) => item.workingHours || 0),
        backgroundColor: "rgba(59,130,246,0.7)",
      },
    ],
  };

  // LINE DATA
  const lineData = {
    labels: data.map((item) => item.date),
    datasets: [
      {
        label: "Performance Trend",
        data: data.map((item) => item.workingHours || 0),
        borderColor: "green",
        tension: 0.4,
      },
    ],
  };

  // PIE DATA
  const pieData = {
    labels: ["Present"],
    datasets: [
      {
        data: [totalDays],
        backgroundColor: ["#3b82f6"],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        User Analytics Dashboard 📊
      </h1>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2 className="text-lg">Total Days</h2>
          <p className="text-3xl font-bold text-blue-500">
            {totalDays}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2 className="text-lg">Total Hours</h2>
          <p className="text-3xl font-bold text-green-500">
            {totalHours.toFixed(2)}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2 className="text-lg">Average Hours</h2>
          <p className="text-3xl font-bold text-purple-500">
            {avgHours}
          </p>
        </div>
      </div>

      {/* BAR CHART */}
      <div className="bg-white p-5 rounded-xl shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Working Hours Analysis
        </h2>

        <Bar data={barData} />
      </div>

      {/* TWO CHARTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* LINE */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Productivity Trend 📈
          </h2>

          <Line data={lineData} />
        </div>

        {/* PIE */}
        <div className="bg-white p-5 rounded-xl shadow flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">
            Attendance Summary 🥧
          </h2>

          <div className="w-[250px]">
            <Doughnut data={pieData} />
          </div>
        </div>
      </div>

      {/* INSIGHT */}
      <div className="bg-blue-500 text-white p-5 rounded-xl mt-8 text-center shadow">
        ⭐ Great consistency! Keep maintaining your attendance performance.
      </div>
    </div>
  );
}

export default UserAnalytics;