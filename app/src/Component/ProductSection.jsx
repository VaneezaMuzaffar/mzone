import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import carImg from "../assets/car.png";
import houseImg from "../assets/house.png";
import chairImg from "../assets/chair.png";

const ProductSection = () => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);

  const categories = [
    { name: "Vehicles" },
    { name: "Property" },
    {
      name: "Mobiles & Tablets",
      subcategories: [
        { name: "iPhone", path: "/iphone" },
        { name: "Android", path: "/android" },
        { name: "iOS", path: "/ios" },
        { name: "Microsoft", path: "/microsoft" },
      ],
    },
    { name: "Electronics" },
    { name: "Furniture & Appliances" },
    { name: "Sports, Arts & Outdoors" },
    { name: "Services" },
    { name: "Jobs" },
    { name: "Pets" },
    { name: "Food" },
    { name: "Equipments & Tools" },
    { name: "Repair & Construction" },
  ];

  const toggleDropdown = (catName) => {
    setOpenDropdown(openDropdown === catName ? null : catName);
  };

  return (
    <div className="min-h-screen bg-white flex p-6 gap-6">
      {/* Sidebar */}
      <aside className="w-64 bg-white border border-gray-200 rounded-xl p-4">
        <ul className="space-y-2">
          {categories.map((cat, i) => (
            <li key={i}>
              <div
                onClick={() =>
                  cat.subcategories
                    ? toggleDropdown(cat.name)
                    : navigate(`/${cat.name.toLowerCase().replace(/ & /g, "-")}`)
                }
                className="flex items-center justify-between text-gray-700 hover:text-blue-600 text-base font-medium cursor-pointer px-2 py-2 rounded-lg hover:bg-gray-100 transition"
              >
                <span>{cat.name}</span>
                {cat.subcategories && (
                  <span
                    className={`transform transition-transform ${
                      openDropdown === cat.name ? "rotate-90" : ""
                    } text-gray-400`}
                  >
                    ›
                  </span>
                )}
              </div>

              {/* Dropdown for Mobiles & Tablets */}
              {openDropdown === cat.name && cat.subcategories && (
                <ul className="pl-6 mt-1 space-y-1 border-l border-gray-200">
                  {cat.subcategories.map((sub, idx) => (
                    <li
                      key={idx}
                      onClick={() => navigate(sub.path)} // ✅ navigate on click
                      className="flex items-center space-x-2 cursor-pointer px-2 py-1 text-sm text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-md transition"
                    >
                      <input type="checkbox" checked readOnly className="accent-teal-500" />
                      <span>{sub.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        <div className="col-span-2 bg-linear-to-r from-[#4B3AE0] to-[#E8E6FE] rounded-xl flex flex-col md:flex-row justify-between items-center p-8 overflow-hidden shadow-sm">
          <div className="max-w-md text-white md:text-left text-center md:pl-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              The Right Car <br /> For You
            </h2>
            <p className="text-gray-100 mt-2 text-sm md:text-base opacity-90">
              Lorem Ipsum Dolor Sit Amet, Connecticut, Orem I
            </p>
            <button className="mt-5 bg-white text-gray-900 font-semibold py-2 px-5 rounded-lg shadow hover:bg-gray-100 transition">
              View Product
            </button>
          </div>
          <div className="relative w-full md:w-auto flex justify-end mt-6 md:mt-0">
            <img
              src={carImg}
              alt="Car"
              className="w-72 md:w-135 object-contain drop-shadow-lg scale-x-[-1]"
            />
          </div>
        </div>

        <div className="bg-[#F5EEE1] rounded-xl p-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-gray-900">
              Find the right <br /> house for you
            </h3>
            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Lorem Ipsum Dolor Sit Amet, Connecticut, Orem I
            </p>
            <button className="mt-4 bg-white text-gray-900 font-semibold py-2 px-4 rounded-lg shadow hover:bg-gray-100">
              View Product
            </button>
          </div>
          <img src={houseImg} alt="House" className="w-25 md:w-50 ml-0 object-contain scale-x-[-1]" />
        </div>

        <div className="bg-[#F3F3F3] rounded-xl p-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-gray-900">
              12k+ home decor products
            </h3>
            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Lorem Ipsum Dolor Sit Amet, Connecticut, Orem I
            </p>
            <button className="mt-4 bg-white text-gray-900 font-semibold py-2 px-4 rounded-lg shadow hover:bg-gray-100">
              View Product
            </button>
          </div>
          <img src={chairImg} alt="Chair" className="w-32 md:w-40 object-contain" />
        </div>
      </main>
    </div>
  );
};

export default ProductSection;
