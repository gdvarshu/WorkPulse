import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

function AdminReports() {

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/admin/reports",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setData(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  // SEARCH
  const filteredData = data.filter((item) =>
    item.userName?.toLowerCase().includes(search.toLowerCase())
  );

  // TOTALS
  const totalEmployees = filteredData.length;

  const totalHours = filteredData.reduce(
    (sum, item) =>{
      return sum + (parseFloat(item.workingHours)||0);
    } ,0);
    
  

  const avgHours =
    filteredData.length > 0
      ? (totalHours / filteredData.length).toFixed(2)
      : "0.00";

  // BAR CHART
  const barData = {
    labels: filteredData.map((item) => item.userName),
    datasets: [
      {
        label: "Working Hours",
        data: filteredData.map((item) => parseFloat(item.workingHours)||0),
        backgroundColor: "rgba(59,130,246,0.7)",
      },
    ],
  };

  // PIE CHART
  const pieData = {
    labels: ["Employees"],
    datasets: [
      {
        data: [totalEmployees],
        backgroundColor: ["#3b82f6"],
      },
    ],
  };

  // PDF DOWNLOAD
  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.text("WorkPulse Monthly Report", 20, 20);

    let y = 40;

    filteredData.forEach((item, index) => {

      doc.text(
        `${index + 1}. ${item.userName} | ${item.date} | ${item.workingHours} hrs`,
        20,
        y
      );

      y += 10;
    });

    doc.save("MonthlyReport.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Admin Reports Dashboard 📄
      </h1>

      {/* SEARCH + BUTTON */}
      <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between">

        <input
          type="text"
          placeholder="Search Employee"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-3 rounded-lg w-full md:w-[300px]"
        />

        <button
          onClick={downloadPDF}
          className="bg-green-500 text-white px-6 py-3 rounded-lg"
        >
          Download PDF
        </button>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2>Total Employees</h2>

          <p className="text-3xl font-bold text-blue-500">
            {totalEmployees}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2>Total Hours</h2>

          <p className="text-3xl font-bold text-green-500">
            {totalHours.toFixed(2)}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2>Average Hours</h2>

          <p className="text-3xl font-bold text-purple-500">
            {avgHours}
          </p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

        <div className="bg-white p-5 rounded-xl shadow">

          <h2 className="text-xl font-semibold mb-4">
            Productivity Chart 📊
          </h2>

          <Bar data={barData} />
        </div>

        <div className="bg-white p-5 rounded-xl shadow">

          <h2 className="text-xl font-semibold mb-4">
            Employees Overview 🥧
          </h2>

          <div className="w-[250px] mx-auto">
            <Doughnut data={pieData} />
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white p-5 rounded-xl shadow overflow-x-auto">

        <table className="w-full border">

          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">Employee</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Hours</th>
            </tr>
          </thead>

          <tbody>

            {filteredData.map((item, index) => (

              <tr key={index} className="text-center">

                <td className="border p-2">
                  {item.userName}
                </td>

                <td className="border p-2">
                  {item.email}
                </td>

                <td className="border p-2">
                  {item.date}
                </td>

                <td className="border p-2">
                  {item.workingHours} hrs
                </td>

              </tr>
            ))}

          </tbody>

        </table>
      </div>
    </div>
  );
}

export default AdminReports;