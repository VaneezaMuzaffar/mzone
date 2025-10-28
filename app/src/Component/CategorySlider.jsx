import React from "react";
import { motion } from "framer-motion";

// ✅ Import your images
import watchImg from "../assets/car.png";
import chairImg from "../assets/chair.png";
import petImg from "../assets/car.png";
import houseImg from "../assets/house.png";
import makeupImg from "../assets/car.png";
import groceryImg from "../assets/chair.png";

const categories = [
  { title: "Watch", products: "3,000 Products", img: watchImg, bg: "bg-amber-100" },
  { title: "Chairs", products: "3,000 Products", img: chairImg, bg: "bg-blue-100" },
  { title: "Pet", products: "3,000 Products", img: petImg, bg: "bg-yellow-100" },
  { title: "House", products: "3,000 Products", img: houseImg, bg: "bg-sky-100" },
  { title: "Makeup", products: "3,000 Products", img: makeupImg, bg: "bg-rose-100" },
  { title: "Grocery", products: "3,000 Products", img: groceryImg, bg: "bg-pink-100" },
  { title: "Chairs", products: "3,000 Products", img: chairImg, bg: "bg-indigo-100" },
];

// ✅ Duplicate the list for seamless infinite scroll
const repeatedCategories = [...categories, ...categories];

const CategorySlider = () => {
  return (
    <div className="bg-white py-10 overflow-hidden">
      <motion.div
        className="flex gap-4"
        animate={{ x: ["0%", "-50%"] }} // move left halfway
        transition={{
          repeat: Infinity, // loop forever
          duration: 15, // control speed
          ease: "linear", // smooth constant speed
        }}
      >
        {repeatedCategories.map((item, i) => (
          <div
            key={i}
            className="w-52 shrink-0 cursor-pointer"
          >
            <div
              className={`rounded-2xl ${item.bg} flex flex-col items-center justify-center p-6 shadow-sm hover:shadow-md transition`}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-20 h-20 object-contain mb-3 hover:scale-105 transition-transform"
              />
              <h3 className="font-semibold text-gray-900">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.products}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default CategorySlider;
