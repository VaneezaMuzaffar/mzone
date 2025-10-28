import React from "react";
import { FaCheckCircle, FaApple, FaGooglePlay } from "react-icons/fa";
import mobileAppImg from "../assets/mobile-mockup.png"; // phone mockup

const MobileAppSection = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-12 lg:px-24 flex flex-col lg:flex-row items-center justify-between gap-12">
      {/* ✅ Left Text Section */}
      <div className="lg:w-1/2 text-center lg:text-left lg:pl-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Try Our <span className="text-blue-600">Mobile App</span> For Better User Experience
        </h2>

        <p className="text-gray-600 mb-8 max-w-md mx-auto lg:mx-0">
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
          Velit officia consequat duis enim velit mollit.
        </p>

        {/* ✅ App Store Buttons */}
        <div className="flex justify-center lg:justify-start gap-4 mb-8 flex-wrap">
          <a
            href="#"
            className="flex items-center bg-black text-white rounded-lg px-5 py-3 gap-3 hover:opacity-80 transition"
          >
            <FaApple className="text-2xl" />
            <div className="text-left text-xs leading-tight">
              <p>Download on the</p>
              <p className="font-semibold text-sm">App Store</p>
            </div>
          </a>

          <a
            href="#"
            className="flex items-center bg-black text-white rounded-lg px-5 py-3 gap-3 hover:opacity-80 transition"
          >
            <FaGooglePlay className="text-2xl" />
            <div className="text-left text-xs leading-tight">
              <p>Get it on</p>
              <p className="font-semibold text-sm">Google Play</p>
            </div>
          </a>
        </div>

        {/* ✅ Feature List */}
        <ul className="space-y-2 text-gray-700 text-sm lg:text-base">
          <li className="flex items-center justify-center lg:justify-start">
            <FaCheckCircle className="text-blue-600 mr-2" /> Access the full kit from mobile app
          </li>
          <li className="flex items-center justify-center lg:justify-start">
            <FaCheckCircle className="text-blue-600 mr-2" /> Unlimited bandwidth
          </li>
        </ul>
      </div>

      {/* ✅ Right Image Section (closer to right edge) */}
      <div className="lg:w-1/2 flex justify-center lg:justify-end lg:pr-4">
        <img
          src={mobileAppImg}
          alt="Mobile App Preview"
          className="w-72 md:w-96 lg:w-[420px] object-contain drop-shadow-2xl"
        />
      </div>
    </section>
  );
};

export default MobileAppSection;
