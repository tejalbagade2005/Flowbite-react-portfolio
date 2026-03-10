import React from "react";

const About = () => {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">About Us</h1>

      <div className="bg-white p-6 rounded-xl shadow-lg">

        <p className="text-gray-600 mb-4">
          Welcome to our Admin Dashboard application. This platform is designed
          to manage users, products, orders, and reports efficiently.
        </p>

        <p className="text-gray-600 mb-4">
          Our goal is to build modern web applications using powerful
          technologies like React and Tailwind CSS to create fast and
          responsive user interfaces.
        </p>

        <p className="text-gray-600">
          This project demonstrates a professional dashboard layout with
          sidebar navigation, navbar, and multiple pages.
        </p>

      </div>


      {/* Features */}

      <div className="grid grid-cols-3 gap-6 mt-8">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">Fast Performance</h2>
          <p className="text-gray-600">
            React provides a fast and smooth user experience.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">Responsive Design</h2>
          <p className="text-gray-600">
            Works perfectly on desktop, tablet, and mobile devices.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-2">Modern UI</h2>
          <p className="text-gray-600">
            Clean and modern interface using Tailwind CSS.
          </p>
        </div>

      </div>

    </div>
  );
};

export default About;