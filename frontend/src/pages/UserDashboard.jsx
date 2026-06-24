import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function UserDashboard() {
  const navigate = useNavigate();

  const handleCheckIn = async () => {
  try {
    const token = localStorage.getItem("token");
     console.log("TOKEN:", token);

    await axios.post(
      "http://localhost:5000/api/attendance/checkin",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`, // ✅ VERY IMPORTANT
        },
      }
    );

    alert("Checked In");
  } catch (err) {
    console.log(err);
    alert("checked in");
  }
};

  const handleCheckOut = async () => {
  try {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/attendance/checkout",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`, // ✅
        },
      }
    );

    alert("Checked Out");
  } catch (err) {
    console.log(err);
    alert("Error");
  }
};
  return (
    <div
  className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center"
  
  style={{
    backgroundImage:
      "url('https://static.vecteezy.com/system/resources/thumbnails/042/673/230/small/hexagon-security-electronic-for-safety-with-hologram-concept-for-future-technology-element-background-business-screen-vector.jpg')",
  }}
>
      <h1 className="text-3xl font-bold mb-4">User Dashboard</h1>

      <button
        onClick={handleCheckIn}
        className="bg-green-500 text-white px-4 py-2 m-2 rounded"
      >
        Check In
      </button>

      <button
        onClick={handleCheckOut}
        className="bg-red-500 text-white px-4 py-2 m-2 rounded"
      >
        Check Out
        
      </button>
      <Link
  to="/history"
  className="bg-blue-500 text-white px-4 py-2 m-2 rounded"
>
  View History
</Link>
<Link
  to="/apply-leave"
  className="bg-orange-500 text-white px-4 py-2 m-2 rounded"
>
  Apply Leave
</Link>
<Link
  to="/leave-history"
  className="bg-purple-500 text-white px-4 py-2 m-2 rounded"
>
  View Leave History
</Link>
<button
  onClick={() => navigate("/analytics")}
  className="bg-blue-500 text-white px-4 py-2 m-2 rounded"
>
  View Analytics
</button>
   
    
  <button
  onClick={() => navigate("/profile")}
  className="bg-pink-500 text-white px-4 py-2 m-2 rounded">
  Profile
</button>

     </div>
  );
}

export default UserDashboard;