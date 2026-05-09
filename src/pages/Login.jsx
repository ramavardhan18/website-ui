import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post(
        "/api/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      alert("Login Successful");
      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B1120]">
      <form
        onSubmit={handleSubmit}
        className="bg-[#111827] p-10 rounded-2xl w-[400px] border border-gray-800"
      >
        <h1 className="text-3xl font-bold mb-8 text-center">
          Admin Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-5 p-4 rounded-lg bg-[#1F2937] border border-gray-700"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full mb-5 p-4 rounded-lg bg-[#1F2937] border border-gray-700"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg font-semibold"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
