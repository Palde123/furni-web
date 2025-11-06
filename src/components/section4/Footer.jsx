import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";
import sofa from "../../assets/sofa.png";
const Footer = () => {
  return (
    <div>
      <div className="flex flex-row justify-around">
        <div className="text-center md:text-left mb-8 md:mb-0">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 mt-10">
            <FaPaperPlane className="inline-block mr-2 text-green-800" />
            Subscribe to Newsletter
          </h3>
          <input
            type="text"
            placeholder="Enter your name"
            className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none"
          />
          <input
            type="email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-md px-4 py-2 w-64 focus:outline-none mx-4"
          />
          <button className="bg-green-800 text-white rounded-md px-4 py-3 hover:bg-green-900 transition mx-5">
            <FaPaperPlane />
          </button>
        </div>
        <div>
          <img src={sofa} className=" h-80 w-100 relative bottom-30 left-20" />
        </div>
      </div>
      {/* Divider */}

      {/* Footer Content */}
      <div className="max-w-7xl mx-auto  flex flex-col md:flex-row justify-between gap-10 relative bottom-30">
        {/* Left Section */}
        <div className="max-w-sm">
          <h1 className="text-3xl font-bold text-green-800 mb-4">Furni.</h1>
          <p className="text-gray-500 mb-6">
            Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis
            nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate
            velit imperdiet dolor tempor tristique. Pellentesque habitant.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4">
            <a
              href="#"
              className="bg-gray-200 text-green-800 w-10 h-10 flex items-center justify-center rounded-full hover:bg-green-800 hover:text-white transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-gray-200 text-green-800 w-10 h-10 flex items-center justify-center rounded-full hover:bg-green-800 hover:text-white transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-gray-200 text-green-800 w-10 h-10 flex items-center justify-center rounded-full hover:bg-green-800 hover:text-white transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="bg-gray-200 text-green-800 w-10 h-10 flex items-center justify-center rounded-full hover:bg-green-800 hover:text-white transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Right Section - Links */}
        <div className="grid grid-cols-2 mt-15 mr-10 sm:grid-cols-4 gap-25 text-gray-600">
          <div className="space-y-2">
            <p>About us</p>
            <p>Services</p>
            <p>Blog</p>
            <p>Contact us</p>
          </div>

          <div className="space-y-2">
            <p>Help Center</p>
            <p>Knowledge base</p>
            <p>Live chat</p>
          </div>
          <div className="space-y-2">
            <p>Nordic Chair</p>
            <p>Kruzo Aero</p>
            <p>Ergonomic Chair</p>
          </div>

          <div className="space-y-2">
            <p>Nordic Chair</p>
            <p>Kruzo Aero</p>
            <p>Ergonomic Chair</p>
          </div>
        </div>
      </div>
      <div className="px-20">
      <hr className="border-gray-300 mb-12 " />
      {/* Footer Bottom */}
      <div className="text-center text-gray-400 text-sm mt-12 pb-5">
        © {new Date().getFullYear()} Furni. All rights reserved.
      </div>
      </div>
    </div>
  );
};

export default Footer;
