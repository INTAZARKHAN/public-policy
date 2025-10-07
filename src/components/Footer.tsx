import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-6 text-center mt-12">
      <p>&copy; {new Date().getFullYear()} GovPolicy Portal. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
