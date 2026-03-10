import React from "react";

const Projects = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold text-center mb-10">
        Projects
      </h1>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {/* Project 1 */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <img
            src="https://img.freepik.com/free-vector/ecommerce-web-page-concept-illustration_114360-8204.jpg"
            alt="project"
            className="w-full h-40 object-cover"
          />

          <div className="p-5">
            <h2 className="text-xl font-bold mb-2">
              E-Commerce Website
            </h2>

            <p className="text-gray-600 mb-4">
              Online shopping website built using React and modern UI.
            </p>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              View Project
            </button>
          </div>
        </div>


        {/* Project 2 */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <img
            src="https://img.freepik.com/free-vector/dashboard-concept-illustration_114360-1010.jpg"
            alt="project"
            className="w-full h-40 object-cover"
          />

          <div className="p-5">
            <h2 className="text-xl font-bold mb-2">
              Admin Dashboard
            </h2>

            <p className="text-gray-600 mb-4">
              Dashboard panel with sidebar, cards, and analytics.
            </p>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              View Project
            </button>
          </div>
        </div>


        {/* Project 3 */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <img
            src="https://img.freepik.com/free-vector/contact-us-concept-illustration_114360-2299.jpg"
            alt="project"
            className="w-full h-40 object-cover"
          />

          <div className="p-5">
            <h2 className="text-xl font-bold mb-2">
              Portfolio Website
            </h2>

            <p className="text-gray-600 mb-4">
              Personal portfolio website using React and Tailwind CSS.
            </p>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              View Project
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Projects;