// src/components/SearchTabs.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const categories = ["buy", "rent", "commercial", "pg/co-living", "plots"];

const SearchTabs = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("buy");

  return (
    <div className="flex justify-center mt-8 animate-slideInLeft">
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-full px-2 py-2 flex gap-2 shadow-2xl border border-slate-700">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveTab(cat);
              navigate(`/category/${cat}`);
            }}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 ${
              activeTab === cat
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                : "text-gray-300 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchTabs;
