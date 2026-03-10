import React from "react";

const Admin = () => {
  return (
    <div className="flex h-screen bg-gray-100">
    { /*Sidebar  */}
      <div className="w-64 h-screen bg-gray-900 text-white p-5">

      <h2 className="text-2xl mb-8 font-bold">Menu</h2>

      <ul className="space-y-4">
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Dashboard</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Users</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Products</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Orders</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Settings</li>
      </ul>

    </div>
<div className="p-6">

      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">Users</h2>
          <p>1200</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">Orders</h2>
          <p>320</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold">Revenue</h2>
          <p>$12,500</p>
        </div>

      </div>
      

        
      </div>
    </div>
  );
};

export default Admin;