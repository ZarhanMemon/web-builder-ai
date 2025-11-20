import React from "react";
import { IoMdMoon } from "react-icons/io";
import { FaUser } from "react-icons/fa";

const Navbar = () => {
  return (
    <>
      <div className="nav flex items-center justify-between px-6 md:px-10 lg:px-[120px] h-[70px]">
        <div className="logo">
          <h3 className="text-[22px] md:text-[25px] font-bold bg-gradient-to-br from-violet-400 to-purple-600 bg-clip-text text-transparent">
            WebBuilder
          </h3>
        </div>

        <div className="icons flex items-center gap-3 md:gap-[15px]">
          <button className="icon" aria-label="Toggle theme" type="button">
            <IoMdMoon />
          </button>
          <button className="icon" aria-label="Open profile" type="button">
            <FaUser />
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
