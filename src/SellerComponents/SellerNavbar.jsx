import React from "react";
import { useNavigate } from "react-router-dom";

export default function SellerNavbar({
  title = "Seller Dashboard",
  backUrl, // if provided, show a back arrow
  actions, // optional React node(s) to render on right side before logout
}) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("You have been logged out!");
    navigate("/"); // Redirect to home page
  };

  return (
    <div className="bg-[#2e2e52] text-white px-5 py-2 flex justify-between items-center shadow-md h-[50px] fixed w-full z-50">
      <div className="flex items-center gap-4">
        {backUrl && (
          <button
            onClick={() => navigate(backUrl)}
            className="text-white hover:text-gray-200"
          >
            ←
          </button>
        )}
        <h3 className="text-lg font-semibold m-0">{title}</h3>
      </div>

      <div className="flex items-center gap-4">
        {actions}
        <button
          onClick={handleLogout}
          className="px-4 py-1.5 rounded-md bg-red-500 hover:bg-red-600 text-white font-semibold text-sm transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
