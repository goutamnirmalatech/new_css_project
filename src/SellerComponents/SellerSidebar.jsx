import React from "react";
import { NavLink } from "react-router-dom";
// import { MdOutlineDashboard } from "react-icons/md";
// import { AiFillPropertySafety } from "react-icons/ai";
// import { AiTwotonePropertySafety } from "react-icons/ai";
export default function SellerSidebar() {
  return (
    <div className="w-[220px] bg-[#2e2e52] text-white h-full pt-8 p-5 flex flex-col items-center items-start gap-4 overflow-auto">
      <ul className="w-full space-y-2">
        <li>
          <NavLink
            to="/sellerDashboard"
            className={({ isActive }) =>
              `w-full flex justify-center items-center px-3 py-2 rounded-md transition-colors ${
                isActive ? "bg-[#48486d]" : "hover:bg-[#3a3a6a]"
              }`
            }
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/sellerproperties"
            className={({ isActive }) =>
              `w-full flex justify-center items-center px-3 py-2 rounded-md transition-colors ${
                isActive ? "bg-[#48486d]" : "hover:bg-[#3a3a6a]"
              }`
            }
          >
            Property
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/sellerinquiries"
            className={({ isActive }) =>
              `w-full flex justify-center items-center px-3 py-2 rounded-md transition-colors ${
                isActive ? "bg-[#48486d]" : "hover:bg-[#3a3a6a]"
              }`
            }
          >
            Seller Inquiries
          </NavLink>
        </li>
      </ul>
    </div>
  );
}
