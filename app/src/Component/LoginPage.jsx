import React, { useState, useEffect } from "react";
import { FaTwitter, FaGoogle, FaFacebookF } from "react-icons/fa";
import logo from "../assets/mzone-logo.PNG";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  // ✅ Load saved email if user already logged in
  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setEmail(user.email); // pre-fill email
      setLoggedIn(true);
    }
  }, []);

  // ✅ Handle login
  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    // Save only email (safe)
    localStorage.setItem("loggedInUser", JSON.stringify({ email }));
    alert("Login successful!");

    setError("");
    setPassword(""); // clear password for security
    setLoggedIn(true);
  };

  // ✅ Handle logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setEmail("");
    setPassword("");
    setLoggedIn(false);
  };

 

  // ✅ Login form
  return (
    <div className="min-h-screen bg-[#128C91] flex items-center justify-center px-4 relative">
      <img src={logo} alt="MZONE Logo" className="absolute top-4 left-6 w-20" />

      <div className="bg-[#0E5053] text-white w-[400px] max-w-full p-8 rounded-2xl shadow-xl">
        <h2 className="text-center text-gray-200 mb-1">Welcome Back!</h2>
        <h1 className="text-center text-xl font-semibold mb-6">
          Login with your email
        </h1>

        <form onSubmit={handleLogin}>
          <label className="block text-sm mb-1 text-gray-200">Email</label>
          <input
            type="email"
            placeholder="Type here..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 px-3 py-2 bg-[#124F51] rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
          />

          <label className="block text-sm mb-1 text-gray-200">Password</label>
          <div className="relative mb-4">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 bg-[#124F51] rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <button
              type="button"
              className="absolute right-3 top-2 text-gray-300 hover:text-gray-100"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          {error && <p className="text-red-400 text-sm mb-2">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#38B8B3] hover:bg-[#3DCBC4] text-gray-900 font-semibold py-2 rounded-md transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-300">
          Don’t have an account?{" "}
          <a href="/signup" className="text-teal-300 hover:underline">
            Sign up
          </a>
        </p>

        <div className="flex justify-center gap-6 mt-6">
          <button className="p-2 bg-[#124F51] rounded-full hover:bg-[#38B8B3] transition">
            <FaTwitter />
          </button>
          <button className="p-2 bg-[#124F51] rounded-full hover:bg-[#38B8B3] transition">
            <FaGoogle />
          </button>
          <button className="p-2 bg-[#124F51] rounded-full hover:bg-[#38B8B3] transition">
            <FaFacebookF />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
