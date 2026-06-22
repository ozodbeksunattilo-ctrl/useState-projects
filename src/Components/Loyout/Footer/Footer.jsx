import React from "react";

function Footer() {
  return (
    <footer className="max-w-[1400px] mx-auto px-8 py-8 mt-10">
      <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left */}
        <div>
          <h2 className="text-white font-semibold text-lg">
            React <span className="text-violet-500">Hooks</span>
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            useState bilan yaratilgan interaktiv UI
          </p>
        </div>

        {/* Center */}
        <div className="flex gap-6 text-gray-400 mt-4 md:mt-0">
          <a href="#" className="hover:text-violet-400 transition">
            Home
          </a>
          <a href="#" className="hover:text-violet-400 transition">
            About
          </a>
          <a href="#" className="hover:text-violet-400 transition">
            Contact
          </a>
        </div>

        {/* Right */}
        <div className="mt-4 md:mt-0">
          <span className="px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400 text-sm font-semibold">
            React State
          </span>
        </div>
      </div>

      <div className="text-center text-gray-600 text-sm mt-6">
        © 2026 React Hooks UI. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;