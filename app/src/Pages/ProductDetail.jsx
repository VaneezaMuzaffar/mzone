import React from "react";
import { useParams } from "react-router-dom";
import { adsData } from "../assets/data";

const ProductDetail = () => {
  const { id } = useParams();
  const ad = adsData.find((item) => item.id === parseInt(id));

  if (!ad) {
    return <div className="p-10 text-center text-gray-600">Ad not found.</div>;
  }

  return (
    <div className="p-8 max-w-4xl mx-auto bg-white rounded-xl shadow">
      <img
        src={ad.image}
        alt={ad.title}
        className="w-full h-80 object-cover rounded-lg mb-6"
      />
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{ad.title}</h1>
      <p className="text-gray-600 mb-2">{ad.location}</p>
      <p className="text-blue-600 font-semibold text-xl mb-4">{ad.price}</p>
      <p className="text-gray-700 leading-relaxed">{ad.description}</p>
    </div>
  );
};

export default ProductDetail;
