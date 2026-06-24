import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 bg-indigo-400">

      <h1 className="text-3xl font-bold mb-6 text-center bg-indigo-200">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-6 ">

        {/* EMPLOYEE */}
        <Link to="/admin/users" className="bg-white p-4 rounded shadow hover:bg-blue-200">
          <h2 className="text-lg font-semibold">Employee Management</h2>
          <p>Add / Update / Delete Employees</p>
        </Link>

        {/* ATTENDANCE */}
        <Link to="/admin/attendance" className="bg-white p-4 rounded shadow hover:bg-green-200">
          <h2 className="text-lg font-semibold">Attendance</h2>
          <p>View Daily & Monthly Reports</p>
        </Link>

        {/* LEAVE */}
        <Link to="/admin/leaves" className="bg-white p-4 rounded shadow hover:bg-yellow-200">
          <h2 className="text-lg font-semibold">Leave Requests</h2>
          <p>Approve or Reject Leaves</p>
        </Link>

        {/* REPORT */}
        <Link to="/admin/reports" className="bg-white p-4 rounded shadow hover:bg-purple-300">
          <h2 className="text-lg font-semibold">Reports</h2>
          <p>Generate Reports</p>
        </Link>

      </div>
    </div>
  );
}

export default AdminDashboard;