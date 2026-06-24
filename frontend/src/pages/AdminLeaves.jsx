import { useEffect, useState } from "react";
import axios from "axios";

function AdminLeaves() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/leave/all",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setData(res.data);
  };

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await axios.put(
      `http://localhost:5000/api/leave/${id}`,
      { status },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    fetchLeaves();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Leave Requests</h2>

      {data.map((item) => (
        <div key={item._id} className="border p-3 mb-2">
          <p>{item.userId?.name}</p>
          <p>{item.reason}</p>
          <p>Status: {item.status}</p>

          <button onClick={() => updateStatus(item._id, "Approved")} className="bg-green-500 text-white px-2 py-1 m-1">Approve</button>
          <button onClick={() => updateStatus(item._id, "Rejected")} className="bg-red-500 text-white px-2 py-1 m-1">Reject</button>
        </div>
      ))}
    </div>
  );
}

export default AdminLeaves;