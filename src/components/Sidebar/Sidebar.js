import React from "react";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-5">

      <h1 className="text-2xl font-bold mb-8">My App</h1>

      <ul className="space-y-4">

        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
          🏠 Home
        </li>

        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
          👤 Users
        </li>

        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
          📦 Products
        </li>

        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
          📊 Reports
        </li>

        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
          ⚙ Settings
        </li>

      </ul>

    </div>
  );
};

export default Sidebar;