import LeftSection from "../sectoin1/LeftSection";
import cart from "../../assets/cart.svg";
import user from "../../assets/user.svg";
import { useState } from "react";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <nav className="flex justify-between items-center px-6 md:px-12 py-4 text-white relative">
        {/* Logo */}
        <h1 className="text-2xl font-semibold tracking-wide">Furni</h1>

        {/* Hamburger for Mobile */}
        <button
          className="block md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="space-y-1">
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
            <span className="block w-6 h-0.5 bg-white"></span>
          </div>
        </button>

        {/* Center Nav Links */}
        <ul
          className={`${
            menuOpen ? "flex" : "hidden"
          } md:flex flex-col md:flex-row gap-6 md:gap-10 text-gray-200 text-sm absolute md:static bg-[#006A4E] md:bg-transparent left-0 top-16 w-full md:w-auto px-6 py-4 md:p-0 transition-all duration-300 z-20`}
        >
          {["Home", "About us", "Services", "Blog", "Contact us"].map((item) => (
            <li
              key={item}
              className="relative group cursor-pointer font-medium"
            >
              <span className="hover:text-white">{item}</span>
              {/* underline animation */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Right Icons */}
        <div className="hidden md:flex gap-5 items-center">
          <img src={user} alt="User Icon" className="w-5 h-5 cursor-pointer" />
          <img src={cart} alt="Cart Icon" className="w-5 h-5 cursor-pointer" />
        </div>
      </nav>

      <LeftSection />
    </div>
  );
};

export default Nav;
