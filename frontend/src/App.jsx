import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import Home from "./pages/Home";
import AttendanceHistory from "./pages/AttendanceHistory";
import AdminUsers from "./pages/AdminUsers";
import AdminAttendance from "./pages/AdminAttendance";
import AdminLeaves from "./pages/AdminLeaves";
import AdminReports from "./pages/AdminReports";
import ApplyLeave from "./pages/ApplyLeave";
import LeaveHistory from "./pages/LeaveHistory";
import UserAnalytics from "./pages/UserAnalytics";
import UserProfile from "./pages/UserProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
         {/* USER */}
        <Route path="/user" element={<UserDashboard />} />
         <Route path="/apply-leave" element={<ApplyLeave />} />
         <Route path="/leave-history" element={<LeaveHistory />} />
         <Route path="/analytics" element={<UserAnalytics />} />
         <Route path="/profile" element={<UserProfile />} />
           {/* ADMIN */}
        <Route path="/history" element={<AttendanceHistory />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/attendance" element={<AdminAttendance />} />
        <Route path="/admin/leaves" element={<AdminLeaves />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;