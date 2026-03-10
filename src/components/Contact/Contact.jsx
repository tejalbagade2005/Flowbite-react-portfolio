import React from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-gray-100 py-16 px-6">

      <h1 className="text-4xl font-bold text-center mb-10">Contact Us</h1>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        {/* Contact Form */}

        <form className="bg-white p-8 rounded-xl shadow-lg">

          <div className="mb-5">
            <label className="block mb-2 font-semibold">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border p-3 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-semibold">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border p-3 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-semibold">Message</label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full border p-3 rounded-lg focus:outline-none focus:border-blue-500"
            ></textarea>
          </div>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Send Message
          </button>

        </form>


        {/* Contact Info */}

        <div>

          <div className="bg-white p-6 rounded-xl shadow mb-6 flex items-center gap-4">
            <FaPhone className="text-blue-600 text-2xl" />
            <div>
              <h3 className="font-bold">Phone</h3>
              <p>+91 9422886320</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow mb-6 flex items-center gap-4">
            <FaEnvelope className="text-blue-600 text-2xl" />
            <div>
              <h3 className="font-bold">Email</h3>
              <p>tejalbagade2005@gamil.com</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow flex items-center gap-4">
            <FaMapMarkerAlt className="text-blue-600 text-2xl" />
            <div>
              <h3 className="font-bold">Location</h3>
              <p>Nagpur, India</p>
            </div>
          </div>

        </div>

      </div>


      {/* Google Map */}

      <div className="max-w-6xl mx-auto mt-12">

        <iframe
          title="map"
          src="https://www.google.com/maps?q=Nagpur&output=embed"
          width="100%"
          height="400"
          className="rounded-xl shadow-lg"
          loading="lazy"
        ></iframe>

      </div>

    </div>
  );
};

export default Contact;