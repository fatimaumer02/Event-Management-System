import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = ({ setIsAdmin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin@example.com" && password === "admin123") {
      setIsAdmin(true);
      navigate("/dashboard");
    } else {
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-pink-50 px-4 sm:px-6 md:px-8 overflow-hidden">
      <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 w-full max-w-md">
        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-[#BA727D] mb-6">
          Admin Login
        </h2>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm sm:text-base"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none text-sm sm:text-base"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 bg-[#BA727D] text-white py-2 rounded-lg font-semibold hover:bg-[#8e5360] transition text-sm sm:text-base"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 bg-gray-300 text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-400 transition text-sm sm:text-base"
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Credentials Info Box */}
        <div className="mt-6 p-4 bg-[#f9f4f4] border border-[#D2BDA2] rounded-lg shadow-sm text-sm sm:text-base text-gray-700">
          <h3 className="font-semibold text-[#BA727D] mb-2 text-center sm:text-left">
            Default Admin Credentials
          </h3>
          <p>
            <span className="font-semibold">Email:</span>{" "}
            <span className="text-gray-800">admin@example.com</span>
          </p>
          <p>
            <span className="font-semibold">Password:</span>{" "}
            <span className="text-gray-800">admin123</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

