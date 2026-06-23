import React from "react";

// Table is now a presentational component that receives its rows as a prop.
// This makes it easy to render real data fetched from an API or passed down
// from a parent component such as SellerDashboard.
export default function Table({ data = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full mx-auto bg-white text-sm shadow-md rounded-lg overflow-hidden">
        <thead className="bg-indigo-600 text-white text-left">
          <tr>
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">Property</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                className="px-3 py-2 border border-gray-300 text-center"
                colSpan={3}
              >
                No properties found.
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr
                key={row.id}
                className={`transition-colors ${
                  idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-gray-100`}
              >
                <td className="px-4 py-2">{row.id}</td>
                <td className="px-4 py-2">{row.property}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      row.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
