
import LeftSection from '../sectoin1/LeftSection';
import cart from "../../assets/cart.svg";
import  user from "../../assets/user.svg";
const Nav = () => {
  return (
    <div>
   <nav className="flex justify-between items-center  px-12 py-4 text-white">
      {/* Left Logo */}
      <h1 className="text-2xl font-semibold tracking-wide">Furni</h1>

      {/* Center Nav Links */}
      <ul className="flex gap-10 text-gray-200 text-sm">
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
      <div className="flex gap-5 items-center">
        <img src={user} alt="User Icon" className="w-5 h-5 cursor-pointer" />
        <img src={cart} alt="Cart Icon" className="w-5 h-5 cursor-pointer" />
      </div>
    </nav>
    <LeftSection/>
    </div>
  );
};

export default Nav;
