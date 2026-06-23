import React from "react";

// Instead of accepting a string name and trying to dynamically resolve
// an icon (which causes Vite import-analysis errors), we now expect the
// parent to pass the actual React component for the icon.
export default function Card({
  title,
  value,
  Icon, // component itself
  color = "bg-white text-gray-800",
}) {
  return (
    <div
      className={`w-full max-w-xs p-4 rounded-xl shadow-md text-center hover:shadow-lg transition-transform transform hover:scale-105 ${color} flex flex-col items-center justify-center aspect-[4/3]`}
    >
      {Icon && <Icon className="mx-auto text-3xl mb-2" />}
      <h3 className="font-medium text-base">{title}</h3>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </div>
  );
}
