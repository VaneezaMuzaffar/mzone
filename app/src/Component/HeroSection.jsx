import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';

// ✅ Import your images from src/assets
import bgImg from '../assets/bg.png';
import logoImg from '../assets/mzone-logo.PNG';
import iconsImg from '../assets/icons.png';

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('Umuahia');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery, 'in location:', location);
  };

  return (
    <div className="min-h-screen relative">
      {/* ✅ Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={bgImg} 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* ✅ Navigation */}
      <nav className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            {/* Logo */}
            <div className="shrink-0">
              <img 
                src={logoImg} 
                alt="MZNH Logo" 
                className="h-10 w-auto md:h-10"
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center space-x-4">
           <Link
           to="/login-page"
           className="text-white hover:text-gray-300 font-medium transition-colors text-sm md:text-base"
           >
           Login
           </Link>
              <span className="text-white">/</span>
              <Link
              to="/signup" 
              className="text-white hover:text-gray-300 font-medium transition-colors text-sm md:text-base">
                Signup
              </Link>
              <button className="bg-blue-600 text-white px-4 py-2 md:px-6 md:py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors text-sm md:text-base">
                Start Selling
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ✅ Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-white text-center px-4 pt-20">
        <div className="mb-8 w-full max-w-2xl">
          <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold leading-tight mb-4">
            Find <span className="text-amber-300">Anything</span> From Your
          </h1>
          <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-white leading-tight">
            Favorite Buyer In <span className="text-amber-300">Nigeria</span>
          </h1>
        </div>

        {/* ✅ Search Bar */}
        <div className="mb-12 w-full max-w-2xl">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <FaSearch className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search anything..."
                className="w-full py-4 pl-10 pr-4 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg border-0"
              />
            </div>

            {/* Location Input */}
            <div className="relative flex-1 md:flex-none md:w-48">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <FaMapMarkerAlt className="w-5 h-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter location"
                className="w-full py-4 pl-10 pr-4 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg border-0"
              />
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-blue-600 text-white py-4 px-8 rounded-lg hover:bg-blue-700 font-medium transition-colors text-lg whitespace-nowrap"
            >
              Search
            </button>
          </form>
        </div>

        {/* ✅ Brand Logos */}
        <div className="mb-16 w-full max-w-2xl">
          <div className="rounded-lg p-4 md:p-6 border border-white border-opacity-30">
            <div className="flex justify-center items-center">
              <img 
                src={iconsImg} 
                alt="Trusted Brands" 
                className="max-w-full h-auto max-h-12 md:max-h-16 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
