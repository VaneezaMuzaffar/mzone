import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx"; // ✅ Import Cart Context
import AdsData from "../assets/data";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart(); // ✅ Get addToCart function from context

  const product = AdsData.find((p) => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [openSection, setOpenSection] = useState(null);

  if (!product) {
    return (
      <div className="p-6 text-center text-red-600">Product not found.</div>
    );
  }

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  // ✅ Add product to cart
  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
  };

  return (
    <div className="container mx-auto p-6">
      {/* Back Link */}
      <Link to="/" className="text-blue-600 underline mb-4 inline-block">
        ← Back to listings
      </Link>

      {/* Product Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <img
          src={product.image}
          alt={product.title}
          className="rounded-xl w-full object-cover"
        />

        <div>
          <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
          <p className="text-green-600 text-xl font-semibold mb-2">
            {product.price}
          </p>
          <p className="text-gray-600 mb-3">{product.location}</p>
          <p className="text-gray-700 mb-4">{product.description}</p>

          {/* Seller Info */}
          <div className="border-t pt-4 mt-4">
            <h3 className="font-semibold mb-2">Seller Info</h3>
            <p>{product.seller.name}</p>
            <p className="text-sm text-gray-500">
              Member since {product.seller.memberSince}
            </p>
          </div>

          {/* Product Actions Section */}
          <div className="mt-6 border-t border-gray-200 pt-4">
            {/* Quantity */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Quantity</p>
              <div className="flex items-center w-32 border border-gray-300 rounded-md overflow-hidden">
                <button
                  onClick={decreaseQty}
                  className="flex-1 text-lg font-bold text-gray-700 hover:bg-gray-100"
                >
                  −
                </button>
                <span className="flex-1 text-center font-medium text-gray-900">
                  {quantity}
                </span>
                <button
                  onClick={increaseQty}
                  className="flex-1 text-lg font-bold text-gray-700 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* ✅ Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-semibold py-3 rounded-lg mt-2 transition"
            >
              ADD TO CART
            </button>

            {/* Care Instructions */}
            <div className="mt-6 border-t border-gray-200 pt-3">
              <button
                onClick={() => toggleSection("care")}
                className="w-full flex justify-between items-center text-gray-800 font-medium py-2"
              >
                Care Instructions
                <span
                  className={`transform transition-transform ${
                    openSection === "care" ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {openSection === "care" && (
                <ul className="list-disc list-inside text-gray-600 text-sm mt-2 space-y-1 leading-relaxed">
                  <li>
                    Use a protective case and screen protector to prevent scratches and drops.
                  </li>
                  <li>
                    Avoid exposing the iPhone to extreme temperatures or direct sunlight.
                  </li>
                  <li>
                    Keep the device away from water or moisture unless it’s water-resistant.
                  </li>
                  <li>
                    Clean the screen with a soft, lint-free cloth — avoid liquid cleaners or sprays.
                  </li>
                  <li>
                    Use only genuine Apple chargers and accessories for best performance.
                  </li>
                  <li>
                    Do not attempt to open or repair the phone yourself — visit an authorized Apple service center.
                  </li>
                </ul>
              )}
            </div>

            {/* Disclaimer */}
            <div className="mt-4 border-t border-gray-200 pt-3">
              <button
                onClick={() => toggleSection("disclaimer")}
                className="w-full flex justify-between items-center text-gray-800 font-medium py-2"
              >
                Disclaimer
                <span
                  className={`transform transition-transform ${
                    openSection === "disclaimer" ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>
              {openSection === "disclaimer" && (
                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                  Actual product color may vary slightly from the image due to
                  lighting conditions or screen settings.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Similar Ads */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">Similar Ads</h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {AdsData.filter((p) => p.id !== product.id)
            .slice(0, 3)
            .map((item) => (
              <Link to={`/product/${item.id}`} key={item.id}>
                <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="rounded-xl w-full h-40 object-cover"
                  />
                  <h4 className="font-semibold mt-2">{item.title}</h4>
                  <p className="text-green-600 font-bold">{item.price}</p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
