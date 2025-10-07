import React from "react";

const Header: React.FC = () => {
  return (
    <header
      className="relative bg-gradient-to-r from-blue-800 to-blue-600 text-white py-28 text-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10 bg-cover bg-center" />
      <div className="relative z-10">
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
          Government & Public Policy Portal
        </h1>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto">
          Transparent, accountable, and citizen-focused governance for a better tomorrow.
        </p>
      </div>
    </header>
  );
};

export default Header;
