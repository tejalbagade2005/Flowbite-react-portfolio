import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-10">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        {/* About */}
        <div>
          <h2 className="text-xl font-bold mb-3">MyPortfolio</h2>
          <p className="text-gray-400">
            This is a personal portfolio website built using React and Tailwind CSS.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-xl font-bold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Projects</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-xl font-bold mb-3">Follow Me</h2>

          <div className="flex space-x-4 text-gray-400">

            <span className="hover:text-white cursor-pointer">🌐</span>
            <span className="hover:text-white cursor-pointer">🐦</span>
            <span className="hover:text-white cursor-pointer">💼</span>
            <span className="hover:text-white cursor-pointer">📸</span>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="text-center text-gray-500 mt-8 border-t border-gray-700 pt-5">
        © 2026 Tejal Bagade. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;