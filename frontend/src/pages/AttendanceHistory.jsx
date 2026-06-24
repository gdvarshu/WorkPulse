import { useEffect, useState } from "react";
import axios from "axios";

function AttendanceHistory() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const token = localStorage.getItem("token");
        

      const res=await axios.get(
          "http://localhost:5000/api/attendance/my",
          
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        
        );
        setData(res.data);
      } catch (err) {
        console.log(res.data);
      }
    };

    fetchAttendance();
  }, []);

  return (
    <div className="min-h-screen p-5">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Attendance History
      </h1>

    <h3>Total Records: {data.length}</h3>
      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Check In</th>
            <th className="p-2 border">Check Out</th>
            <th>Working Hours </th>
            
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index} className="text-center">
              <td className="border p-2">
  {new Date(item.date).toLocaleDateString("en-GB")}
</td>
              <td className="border p-2">{item.checkIn}</td>
              <td className="border p-2">
                {item.checkOut || "—"}
              </td>
              <td className="border p-2">
                {item.workingHours} hrs
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceHistory;