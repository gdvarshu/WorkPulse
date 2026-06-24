import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-500 text-white text-center"
    style={{
    backgroundImage: "url('https://img.freepik.com/free-photo/biometric-technology-background-with-fingerprint-scanning-system-virtual-screen-digital-remix_53876-104197.jpg?semt=ais_incoming&w=740&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
  >
      
      <h1 className="text-6xl font-bold mb-4">
        WorkPulse
      </h1>

      <p className="mb-6 text-4xl">
        Smart Attendance and Leave Management System
      </p>

      <div className="space-x-4">
        <Link
          to="/login"
          className="bg-white text-blue-500 px-6 py-2 rounded-lg font-medium"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="bg-white text-blue-500 px-6 py-2 rounded-lg font-medium"
        >
          Register
        </Link>
      </div>

    </div>
  );
}

export default Home;