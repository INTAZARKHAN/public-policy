"use client";
import Link from "next/link";
import Image from "next/image";
import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full bg-white/70 backdrop-blur-md shadow-sm border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        <div className="flex items-center space-x-2">
          <Image src="/number.png" alt="GovPolicy Logo" width={40} height={40} />
          <span className="text-xl font-bold text-blue-800 tracking-wide">GovPolicy</span>
        </div>
        <ul className="flex space-x-8 text-gray-700 font-medium">
          {["Home", "About", "Policies", "Contact"].map((item) => (
            <li key={item}>
              <Link
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="hover:text-blue-600 transition-colors duration-300"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
