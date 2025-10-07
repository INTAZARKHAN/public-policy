import React from "react";

interface PolicyCardProps {
  title: string;
  description: string;
  category: string;
}

const PolicyCard: React.FC<PolicyCardProps> = ({ title, description, category }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-transparent opacity-0 hover:opacity-50 transition-opacity" />
      <div className="relative z-10">
        <span className="inline-block text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full mb-4">
          {category}
        </span>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default PolicyCard;
