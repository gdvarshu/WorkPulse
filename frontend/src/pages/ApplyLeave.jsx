import { useState } from "react";
import axios from "axios";

function ApplyLeave() {
  const [data, setData] = useState({
    reason: "",
    fromDate: "",
    toDate: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/leave/apply",
      data,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    alert("Leave Applied");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Apply Leave</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="reason" placeholder="Reason" onChange={handleChange} className="border p-2 w-full" />
        <input type="date" name="fromDate" onChange={handleChange} className="border p-2 w-full" />
        <input type="date" name="toDate" onChange={handleChange} className="border p-2 w-full" />

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Apply
        </button>
      </form>
    </div>
  );
}

export default ApplyLeave;