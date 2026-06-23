import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white font-sans">
      {/* Our Brands */}
      <div className="bg-gray-950 px-5 py-2 flex justify-end text-sm text-gray-400 border-b border-gray-800">
        Our Brands: <span className="font-bold text-gray-300 ml-2">🏢 PROPTIGER</span>
      </div>

      {/* Part of REA Group */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-8 text-2xl font-bold shadow-lg">
        Part of <span className="text-yellow-300">🏠 REA Group</span>
      </div>

      {/* Navigation Links */}
      <div className="bg-gray-900 text-center text-gray-300 font-bold border-b border-gray-800 flex flex-wrap justify-around py-6 gap-2">
        <a href="#" className="px-3 py-1 hover:text-indigo-400 transition">REAL ESTATE</a>
        <a href="#" className="px-3 py-1 hover:text-indigo-400 transition">RENTALS</a>
        <a href="#" className="px-3 py-1 hover:text-indigo-400 transition">PROJECTS</a>
        <a href="#" className="px-3 py-1 hover:text-indigo-400 transition">CITY DATA</a>
        <a href="#" className="px-3 py-1 hover:text-indigo-400 transition">POPULAR SEARCHES</a>
      </div>

      {/* Main Content */}
      <div className="bg-gray-950 flex flex-wrap px-10 py-12 gap-8">
        {/* Column 1 */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="text-white font-bold mb-4 text-lg">Find Properties for Sale</h3>
          <ul className="text-gray-400 space-y-2">
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Mumbai</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Bengaluru</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Hyderabad</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Pune</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Chennai</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="text-white font-bold mb-4 text-lg">More Cities</h3>
          <ul className="text-gray-400 space-y-2">
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Delhi</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Gurgaon</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Noida</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Kolkata</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Ahmedabad</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="text-white font-bold mb-4 text-lg">Popular Areas</h3>
          <ul className="text-gray-400 space-y-2">
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Thane</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Navi Mumbai</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Faridabad</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Ghaziabad</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📍 Flats in Coimbatore</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="flex-1 min-w-[200px]">
          <h3 className="text-white font-bold mb-4 text-lg">Property Types</h3>
          <ul className="text-gray-400 space-y-2">
            <li className="hover:text-indigo-400 cursor-pointer transition">🏠 Properties in India</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">🌾 Agricultural Lands</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">📐 Plots in India</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">🏢 Flats in India</li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-black border-t border-gray-800 flex flex-wrap justify-between px-10 py-12 text-gray-400 text-sm gap-8">
        {/* Logo */}
        <div className="min-w-[150px]">
          <div className="font-bold text-2xl text-white mb-2">🏠 NESTORA</div>
          <p className="text-gray-500 text-xs">Your trusted platform for property</p>
        </div>

        {/* Company */}
        <div className="flex-1 min-w-[150px]">
          <h4 className="text-white font-bold mb-3">COMPANY</h4>
          <ul className="space-y-2">
            <li className="hover:text-indigo-400 cursor-pointer transition">Careers</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">About Us</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">For Partners</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">Terms & Conditions</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">Privacy Policy</li>
          </ul>
        </div>

        {/* Partner Sites */}
        <div className="flex-1 min-w-[150px]">
          <h4 className="text-white font-bold mb-3">PARTNER SITES</h4>
          <ul className="space-y-2">
            <li className="hover:text-indigo-400 cursor-pointer transition">🏢 Proptiger</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">🌐 realestate.com.au</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">🇺🇸 realtor.com</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">🌏 99.co</li>
          </ul>
        </div>

        {/* Explore */}
        <div className="flex-1 min-w-[150px]">
          <h4 className="text-white font-bold mb-3">EXPLORE</h4>
          <ul className="space-y-2">
            <li className="hover:text-indigo-400 cursor-pointer transition">📰 News</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">💰 Home Loans</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">🗺️ Sitemap</li>
            <li className="hover:text-indigo-400 cursor-pointer transition">🌍 International</li>
          </ul>
        </div>

        {/* Mobile App */}
        <div className="flex-1 min-w-[200px]">
          <h4 className="text-white font-bold mb-3">📱 MOBILE APP</h4>
          <div className="flex gap-3 mt-3">
            <div className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition cursor-pointer text-xs font-semibold">
              🍎 App Store
            </div>
            <div className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition cursor-pointer text-xs font-semibold">
              🎮 Play Store
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-black border-t border-gray-800 text-center py-6 text-gray-500 text-xs">
        <p>&copy; 2026 NESTORA.com - All Rights Reserved | Designed with ❤️ for property seekers</p>
      </div>
    </footer>
  );
}
