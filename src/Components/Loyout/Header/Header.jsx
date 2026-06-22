import React from "react";
import { FaCode } from "react-icons/fa";

function Header() {
  return (
    <header className="max-w-[1400px] mx-auto px-8 py-6">
      <nav className="flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
            <FaCode className="text-white text-lg" />
          </div>

          <div>
            <h1 className="text-white text-xl font-bold">
              React <span className="text-violet-500">Hooks</span>
            </h1>
            <p className="text-gray-500 text-sm">
              useState Practice
            </p>
          </div>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-400">
          <li className="hover:text-violet-400 cursor-pointer transition">
            Home
          </li>
          <li className="hover:text-violet-400 cursor-pointer transition">
            About
          </li>
          <li className="hover:text-violet-400 cursor-pointer transition">
            Projects
          </li>
        </ul>

        {/* Button */}
        <button
          className="
            px-6 py-3
            rounded-2xl
            bg-violet-600
            text-white
            font-semibold
            hover:scale-105
            transition
          "
        >
          Dashboard
        </button>

      </nav>
    </header>
  );
}

export default Header;