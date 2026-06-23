import React from 'react'

export default function SearchButtons() {
  return (
    <div className="mt-8 flex justify-center animate-slideInRight">
      <button className="group bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 px-8 py-4 rounded-full text-white text-base font-bold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2 border border-emerald-400/50">
        <span className="text-xl">🏠</span>
        Are you a property Owner? Sell/Rent for <span className="text-yellow-300 font-black">FREE</span>
        <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
      </button>
    </div>
  );
}
