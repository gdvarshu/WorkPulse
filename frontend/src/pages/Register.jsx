// pages/Register.jsx
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";


function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        data
      );

      alert("Registered Successfully");
      navigate("/");
    } catch (err) {
      alert("Error");
    }
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-blue-500">
    
    {/* Card */}
    <div className="bg-white p-8 rounded-xl shadow-lg w-96">
      
      <h2 className="text-2xl font-bold text-center mb-6">
        Register Page
      </h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" onChange={handleChange} 
          className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>
          <input name="email" placeholder="Email" onChange={handleChange}
          className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />
          <input type="password" name="password" placeholder="Password" onChange={handleChange}
          className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />

          <select name="role" onChange={handleChange}
          className="w-full mb-3 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400">
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <button className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition">Register</button>
        </form>

        <p>
          Already have an account?{" "}
          <Link to="/">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;