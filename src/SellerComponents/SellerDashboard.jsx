import React, { useState, useEffect } from "react";
import SellerNavbar from "./SellerNavbar";
import SellerSidebar from "./SellerSidebar";
import Card from "./Card";
import Graph from "./Graph";
import Table from "./Table";

// icons used in cards
import { MdOutlineDashboard } from "react-icons/md";
import { AiOutlineCheckCircle, AiOutlineCloseCircle } from "react-icons/ai";
import { BiRupee } from "react-icons/bi";
// import SellerInquiries from "./SellerInquiries";

export default function SellerDashboard() {
  const sellerid = "s1"; // replace with logged-in seller id dynamically

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // compute derived metrics
  const total = properties.length;
  const active = properties.filter((p) => p.status === "Active").length;
  const inactive = total - active;
  const revenue = properties.reduce((acc, p) => acc + (p.price || 0), 0);

  useEffect(() => {
    // simulate fetch; replace with real endpoint
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/properties?seller=${sellerid}`);
        if (!res.ok) throw new Error("Network response was not ok");
        const json = await res.json();
        setProperties(json);
      } catch (err) {
        console.error("Failed to load properties", err);
        // fallback to hard-coded data while developing
        setProperties([
          { id: 1, property: "Flat in Delhi", status: "Active", price: 12000 },
          { id: 2, property: "Villa in Mumbai", status: "Inactive", price: 0 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [sellerid]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white">
      <SellerNavbar />

      <div className="flex">
        {/* fixed sidebar below navbar */}
        <div className="w-[220px] fixed top-[50px] left-0 h-[calc(100vh-50px)] z-30">
          <SellerSidebar />
        </div>

        {/* content area with left margin + top padding for navbar */}
        <div className="flex-1 p-6 bg-gray-100 ml-[220px] pt-[50px]">
          <div className="max-w-screen-xl mx-auto">
            {/* heading is already shown in navbar, keep it for screen readers only */}
            <h1 className="sr-only">Seller Dashboard</h1>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
              <Card
                title="Total Properties"
                value={loading ? "…" : total}
                Icon={MdOutlineDashboard}
                color="bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-800"
              />
              <Card
                title="Active"
                value={loading ? "…" : active}
                Icon={AiOutlineCheckCircle}
                color="bg-gradient-to-r from-green-50 to-green-100 text-green-800"
              />
              <Card
                title="Inactive"
                value={loading ? "…" : inactive}
                Icon={AiOutlineCloseCircle}
                color="bg-gradient-to-r from-red-50 to-red-100 text-red-800"
              />
              <Card
                title="Revenue"
                value={loading ? "…" : `₹${revenue.toLocaleString()}`}
                Icon={BiRupee}
                color="bg-gradient-to-r from-yellow-50 to-yellow-100 text-yellow-800"
              />
            </div>

            {/* Seller Inquiries */}
            {/* <SellerInquiries sellerid={sellerid} /> */}

            {/* Table + Graph */}
            <div className="flex flex-col lg:flex-row gap-8 mt-12">
              <div className="flex-1 bg-white shadow-md rounded-2xl p-6">
                <Table data={properties} />
              </div>
              <div className="flex-1 bg-white shadow-md rounded-2xl p-6">
                <Graph
                  title="Revenue over properties"
                  salesData={{
                    labels: properties.map((p, idx) => `#${idx + 1}`),
                    datasets: [
                      {
                        label: "Revenue",
                        data: properties.map((p) => p.price || 0),
                        borderColor: "#5e4fa2",
                        borderWidth: 2,
                        tension: 0.3,
                        fill: true, // gradient is applied inside Graph 
                      },
                    ],
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
