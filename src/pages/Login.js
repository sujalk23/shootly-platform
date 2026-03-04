import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import axios from "axios";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      login(res.data);

      navigate(
        res.data.role === "photographer"
          ? "/photographer-dashboard"
          : "/client-dashboard"
      );

    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="flex items-center justify-center pt-40">
        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 p-10 rounded w-96"
        >
          <h2 className="text-3xl mb-6 text-center">Login</h2>

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full mb-4 p-3 bg-black border border-gray-700"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full mb-6 p-3 bg-black border border-gray-700"
            required
          />

          <button className="w-full bg-white text-black py-3">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;