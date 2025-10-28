import React from "react";
import { Link } from "react-router-dom";
import AdsData from "../assets/data";
import MobileAppSection from "../Component/MobileAppSection";

const Iphone = () => {
  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Found {AdsData.length} ads in Nigeria</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {AdsData.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4"
          >
            <Link to={`/product/${item.id}`}>
              <img
                src={item.image}
                alt={item.title}
                className="rounded-xl w-full h-52 object-cover"
              />
            </Link>
            <div className="mt-3">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.location}</p>
              <div className="flex justify-between mt-2">
                <p className="text-green-600 font-bold">{item.price}</p>
                <p className="text-gray-400 text-xs">Views: {item.views}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
       <MobileAppSection/>
    </div>
   
  );
};

export default Iphone;
