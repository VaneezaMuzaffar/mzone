import React, { useState } from "react";
import logo from "../assets/mzone-logo.PNG"; // ✅ import your logo

const SignupPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    city: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignup = (e) => {
    e.preventDefault();

    const { firstName, lastName, phone, email, city, password, confirmPassword } =
      formData;

    // ✅ Basic validation
    if (
      !firstName ||
      !lastName ||
      !phone ||
      !email ||
      !city ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // ✅ Save data in localStorage
    localStorage.setItem("signupData", JSON.stringify(formData));

    alert("Account created successfully!");
    setError("");
    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      city: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#128C91] flex items-center justify-center px-4 relative">
      {/* ✅ Logo */}
      <img
        src={logo}
        alt="MZONE Logo"
        className="absolute top-6 left-6 w-15"
      />

      {/* ✅ Signup Card */}
      <div className="bg-[#0E5053] text-white w-[850px] max-w-full p-10 rounded-2xl shadow-xl">
        <h2 className="text-center text-gray-200 mb-1">Welcome Here!</h2>
        <h1 className="text-center text-2xl font-semibold mb-8">
          Signup with your Account
        </h1>

        <form onSubmit={handleSignup}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* First Name */}
            <div>
              <label className="block text-sm mb-1 text-gray-200">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Type here..."
                className="w-full px-3 py-2 bg-[#124F51] rounded-md text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm mb-1 text-gray-200">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Type here..."
                className="w-full px-3 py-2 bg-[#124F51] rounded-md text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm mb-1 text-gray-200">
                Phone Number
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Type here..."
                className="w-full px-3 py-2 bg-[#124F51] rounded-md text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm mb-1 text-gray-200">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Type here..."
                className="w-full px-3 py-2 bg-[#124F51] rounded-md text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none"
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-sm mb-1 text-gray-200">City</label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#124F51] rounded-md text-gray-100 focus:ring-2 focus:ring-teal-400 focus:outline-none"
              >
                <option value="">Select City</option>
                <option value="Karachi">Karachi</option>
                <option value="Lahore">Lahore</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Peshawar">Peshawar</option>
                <option value="Quetta">Quetta</option>
              </select>
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-sm mb-1 text-gray-200">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="********"
                className="w-full px-3 py-2 bg-[#124F51] rounded-md text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-8 text-gray-300 hover:text-gray-100"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <label className="block text-sm mb-1 text-gray-200">
                Confirm Password
              </label>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="********"
                className="w-full px-3 py-2 bg-[#124F51] rounded-md text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-teal-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-8 text-gray-300 hover:text-gray-100"
              >
                {showConfirmPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && <p className="text-red-400 text-sm mt-3">{error}</p>}

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full mt-6 bg-[#38B8B3] hover:bg-[#3DCBC4] text-gray-900 font-semibold py-2 rounded-md transition"
          >
            Signup
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm mt-4 text-gray-300">
          Already have an account?{" "}
          <a href="/login-page" className="text-teal-300 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
