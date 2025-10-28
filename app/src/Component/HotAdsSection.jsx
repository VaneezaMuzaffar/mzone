import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adsData } from "../assets/data";

const HotAdsSection = () => {
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  return (
    <section className="bg-white py-10 px-4 sm:px-6 lg:px-8">
      {/* 🔥 Section Title */}
      <h2 className="text-xl md:text-2xl font-semibold mb-6">
        🔥 Hot Ads On <span className="text-blue-600 font-bold">MZone</span>
      </h2>

      {/* 🧩 Grid of Ads */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {adsData.map((ad) => (
          <div
            key={ad.id}
            className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
          >
            {/* Image with Heart Icon */}
            <div className="relative">
              <img
                src={ad.image}
                alt={ad.title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <button
                onClick={() => toggleFavorite(ad.id)}
                className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition"
              >
                {favorites.includes(ad.id) ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="red"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="red"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.752 6.548a5.751 5.751 0 00-9.193-1.965L12 5.828l-.56-.545A5.751 5.751 0 002.248 6.548a5.75 5.75 0 00.193 8.165L12 22.25l9.559-7.537a5.75 5.75 0 00.193-8.165z"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-5 h-5 text-gray-500"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.752 6.548a5.751 5.751 0 00-9.193-1.965L12 5.828l-.56-.545A5.751 5.751 0 002.248 6.548a5.75 5.75 0 00.193 8.165L12 22.25l9.559-7.537a5.75 5.75 0 00.193-8.165z"
                    />
                  </svg>
                )}
              </button>
            </div>

            {/* Text Content */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 text-sm md:text-base mb-1">
                {ad.title}
              </h3>
              <p className="text-gray-500 text-sm mb-2">{ad.location}</p>
              <div className="flex justify-between items-center">
                <span className="text-blue-600 font-bold">{ad.price}</span>
                <button
                  onClick={() => navigate(`/p-detail/${ad.id}`)}
                  className="text-sm text-gray-500 hover:text-blue-600 transition"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 👇 View More Button */}
      <div className="flex justify-center mt-10">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow transition">
          View More Ads
        </button>
      </div>
    </section>
  );
};

export default HotAdsSection;
