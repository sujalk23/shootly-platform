import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

const PhotographerDashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/users/me",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(res.data);
      } catch (err) {
        console.error(err.response?.data || err.message);
      }
    };

    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="flex flex-col items-center justify-center pt-40">
        <h1 className="text-4xl mb-6">
          {user ? `Welcome ${user.name}` : "Loading..."}
        </h1>

        {user && (
          <>
            <p>Role: {user.role}</p>
            <p>Email: {user.email}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default PhotographerDashboard;