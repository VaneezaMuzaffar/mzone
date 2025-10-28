import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#0B1A1C] text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* About Us */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">About us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">About Mzone</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Billing Policy</a></li>
              <li><a href="#" className="hover:text-white">Latest Ads</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:support@mzone.ug" className="hover:text-white">
                  support@mzone.ug
                </a>
              </li>
              <li><a href="#" className="hover:text-white">Safety tips</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          {/* Our Resources */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Our resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Mzone on FB</a></li>
              <li><a href="#" className="hover:text-white">Our Instagram</a></li>
              <li><a href="#" className="hover:text-white">Our YouTube</a></li>
              <li><a href="#" className="hover:text-white">Our Twitter</a></li>
            </ul>
          </div>

          {/* Hot Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Hot links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Mzone Products</a></li>
              <li><a href="#" className="hover:text-white">Mzone Affiliate Program</a></li>
              <li><a href="#" className="hover:text-white">Mzone Training</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Mzone. All rights reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
