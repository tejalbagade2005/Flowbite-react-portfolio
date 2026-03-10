import React from "react";

const Home = () => {
  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Section */}

      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Build Modern Websites with React
          </h1>

          <p className="text-gray-600 mb-6">
            React makes it painless to create interactive UIs. Design simple
            views for each state in your application.
          </p>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg mr-4 hover:bg-blue-700">
            Get Started
          </button>

          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white">
            Learn More
          </button>
        </div>

        <div>
          <img
            src="https://img.freepik.com/free-vector/programming-concept-illustration_114360-1351.jpg"
            alt="hero"
            className="rounded-xl shadow-lg"
          />
        </div>

      </div>


      {/* Features Section */}

      <div className="bg-white py-16">

        <h2 className="text-3xl font-bold text-center mb-10">
          Our Features
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Fast Development</h3>
            <p className="text-gray-600">
              Build applications quickly using reusable React components.
            </p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Responsive Design</h3>
            <p className="text-gray-600">
              Your website will look great on all devices.
            </p>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">Modern UI</h3>
            <p className="text-gray-600">
              Create beautiful interfaces with modern design.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;