import { useEffect, useState } from "react";
import axios from "axios";

function UserProfile() {
  const [user, setUser] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  const [editData, setEditData] = useState({
    name: "",
    password: "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/auth/me",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUser(res.data);
      setEditData({ name: res.data.name, password: "" }); // prefill
    };

    fetchUser();
  }, []);

  // handle input
  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // update profile
  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        "http://localhost:5000/api/auth/update",
        editData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Profile Updated ✅");

      setUser(res.data.user);
      setIsEditing(false);
    } catch (err) {
      alert("Error updating profile");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521791136064-7986c2920216')",
      }}
    >
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl w-[350px] text-center">
        
        {/* Avatar */}
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          User Profile
        </h2>

        {/* 🔥 IMPORTANT PART */}
        {!isEditing ? (
          <>
            {/* VIEW MODE */}
            <div className="text-left space-y-3">
              <p className="bg-gray-100 p-2 rounded">
                <strong>👤 Name:</strong> {user.name}
              </p>

              <p className="bg-gray-100 p-2 rounded">
                <strong>📧 Email:</strong> {user.email}
              </p>

              <p className="bg-gray-100 p-2 rounded">
                <strong>🎭 Role:</strong> {user.role}
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <button
                onClick={() => setIsEditing(true)}
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
              >
                Edit Profile
              </button>

              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.href = "/login";
                }}
                className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            {/* EDIT MODE */}
            <div className="space-y-3">
              <input
                type="text"
                name="name"
                value={editData.name}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter name"
              />

              <input
                type="password"
                name="password"
                onChange={handleChange}
                className="w-full p-2 border rounded"
                placeholder="Enter new password"
              />

              <button
                onClick={handleUpdate}
                className="w-full bg-green-500 text-white py-2 rounded-lg"
              >
                Save Changes
              </button>

              <button
                onClick={() => setIsEditing(false)}
                className="w-full bg-red-500 text-white py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default UserProfile;