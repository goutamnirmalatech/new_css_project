import React from "react";
import axios from "axios";
import Swal from "sweetalert2";

const PropertyCard = ({ property, buyerid }) => {
  const sendInquiry = async () => {
    try {
      const res = await axios.post("http://localhost:7000/addinquiry", {
        buyerid: buyerid,
        sellerid: property.sellerid,
        propertyid: property.id,
        message: "I’m interested in your property!",
      });

      Swal.fire("✅ Success", res.data.message, "success");
    } catch (err) {
      Swal.fire("❌ Error", "Something went wrong!", "error");
      console.error(err);
    }
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 w-80 border border-gray-100">
      {/* Image Container */}
      <div className="relative overflow-hidden h-56 bg-gradient-to-br from-gray-200 to-gray-300">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
          onClick={sendInquiry}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
          <button
            onClick={sendInquiry}
            className="opacity-0 group-hover:opacity-100 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300"
          >
            🔔 Inquire Now
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
          {property.title}
        </h3>
        <p className="text-gray-600 text-sm flex items-center mb-3">
          📍 {property.location}
        </p>
        
        {/* Footer */}
        <div className="flex gap-2">
          <button
            onClick={sendInquiry}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Send Inquiry
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
