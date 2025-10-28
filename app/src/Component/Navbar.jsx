import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiPhone, FiSearch } from "react-icons/fi";
import { FaWhatsapp, FaUser, FaShoppingBag } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { useCart } from "../context/CartContext.jsx"; // ✅ Cart context import

import womenImg from "../assets/car.png";
import menImg from "../assets/house.png";
import girlsImg from "../assets/chair.png";

const allProducts = [
  { id: 1, name: "Luxury Car", category: "Car", path: "/furniture" },
  { id: 2, name: "Modern House", category: "Property", path: "/property" },
  { id: 3, name: "Office Chair", category: "Furniture", path: "/furniture" },
  { id: 4, name: "Canon Camera", category: "Mobile", path: "/mobile" },
  { id: 5, name: "Mobile Phone", category: "Mobile", path: "/mobile" },
];

// 🔹 Mega Menu Component
const MegaMenu = ({ image }) => (
  <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 bg-white text-black rounded-lg shadow-lg w-64 p-3 z-50">
    <img
      src={image}
      alt="menu preview"
      className="w-full h-32 object-cover rounded-md mb-2"
    />
    <p className="text-center text-sm font-medium">
      Explore our latest collection!
    </p>
  </div>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoverMenu, setHoverMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const navigate = useNavigate();

  // ✅ Get cart items from context
  const { cartItems } = useCart();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // 🔹 Dynamic image selection for MegaMenu
  const getMenuImage = (menu) => {
    switch (menu) {
      case "Home":
        return womenImg;
      case "Property":
        return menImg;
      case "Mobile":
        return girlsImg;
      default:
        return womenImg;
    }
  };

  // 🔹 Handle Search
  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.trim() === "") {
      setFiltered([]);
    } else {
      const results = allProducts.filter((item) =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      setFiltered(results);
    }
  };

  // 🔹 Navigate to product page when clicked
  const handleSelect = (path) => {
    setQuery("");
    setFiltered([]);
    navigate(path);
  };

  return (
    <header className="w-full relative">
      {/* 🔹 Top Navbar */}
      <nav className="bg-black text-white flex items-center justify-between px-6 py-3 relative">
        {/* Left Icons */}
        <div className="flex items-center space-x-3">
          <FiPhone className="text-xl cursor-pointer hover:text-gray-400" />
          <FaWhatsapp className="text-xl text-green-500 cursor-pointer hover:text-green-400" />
        </div>

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          <span className="text-cyan-400">M</span>
          <span className="text-yellow-400">Zone</span>
        </Link>

        {/* Right Icons */}
        <div className="hidden md:flex items-center space-x-5 relative">
          {/* 🔍 Search */}
          <div className="relative">
            <FiSearch
              className="text-xl cursor-pointer hover:text-gray-400"
              onClick={() => setSearchOpen(!searchOpen)}
            />

            {/* Search Box */}
            {searchOpen && (
              <div className="absolute right-0 top-8 bg-white rounded-md shadow-lg p-3 w-72 text-black z-50">
                <input
                  type="text"
                  value={query}
                  onChange={handleSearch}
                  placeholder="Search for car, furniture, camera..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />

                {/* Filter Results */}
                {filtered.length > 0 && (
                  <ul className="mt-2 max-h-48 overflow-y-auto">
                    {filtered.map((item) => (
                      <li
                        key={item.id}
                        onClick={() => handleSelect(item.path)}
                        className="px-3 py-2 cursor-pointer hover:bg-cyan-100 rounded text-sm"
                      >
                        {item.name}{" "}
                        <span className="text-gray-500 text-xs">
                          ({item.category})
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {query && filtered.length === 0 && (
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    No results found
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Currency, Profile, Cart */}
          <select className="bg-black text-white text-sm border-none focus:outline-none">
            <option>PKR</option>
            <option>USD</option>
          </select>

          <Link to="/login-page">
            <FaUser className="text-xl cursor-pointer hover:text-gray-400" />
          </Link>

          {/* 🛒 Cart Icon */}
          <div className="relative">
            <FaShoppingBag className="text-xl cursor-pointer hover:text-gray-400" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
        </div>

        {/* Hamburger (mobile only) */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* 🔹 Desktop Menu */}
      <div className="hidden md:flex justify-center bg-black border-t border-gray-700 py-2 space-x-10 text-sm font-semibold relative">
        {[
          { label: "Home", path: "/home" },
          { label: "Property", path: "/property" },
          { label: "Mobile", path: "/mobile" },
          { label: "Car", path: "/furniture" },
        ].map((item) => (
          <div
            key={item.label}
            onMouseEnter={() => setHoverMenu(item.label)}
            onMouseLeave={() => setHoverMenu(null)}
            className="relative transition duration-200 cursor-pointer text-white hover:text-cyan-400"
          >
            <Link to={item.path}>{item.label}</Link>
            {hoverMenu === item.label && (
              <MegaMenu image={getMenuImage(item.label)} />
            )}
          </div>
        ))}
      </div>

      {/* 🔹 Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black text-white flex flex-col items-center space-y-4 py-5 border-t border-gray-700 transition-all duration-300 ease-in-out">
          {[
            { label: "Home", path: "/home" },
            { label: "Property", path: "/property" },
            { label: "Furniture", path: "/mobile" },
            { label: "Car", path: "/furniture" },
          ].map((item) => (
            <Link
              to={item.path}
              key={item.label}
              onClick={() => setMenuOpen(false)}
              className="text-lg font-semibold hover:text-cyan-400"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
