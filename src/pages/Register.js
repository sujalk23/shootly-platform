import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import axios from "axios";

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "client"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("FORM SUBMITTED");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      const { token, role } = res.data;

      login({ token, role });

      navigate(
        role === "photographer"
          ? "/photographer-dashboard"
          : "/client-dashboard"
      );

    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.msg || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="flex items-center justify-center pt-40">
        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-2xl w-96"
        >
          <h2 className="text-3xl font-bold italic mb-6 text-center">
            Register
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
            className="w-full mb-4 p-3 bg-black border border-white/10 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
            className="w-full mb-4 p-3 bg-black border border-white/10 rounded"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="w-full mb-4 p-3 bg-black border border-white/10 rounded"
          />

          <select
            name="role"
            onChange={handleChange}
            className="w-full mb-6 p-3 bg-black border border-white/10 rounded"
          >
            <option value="client">Client</option>
            <option value="photographer">Photographer</option>
          </select>

          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded font-semibold hover:bg-gray-300 transition"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;