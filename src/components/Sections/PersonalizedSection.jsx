import React from "react";
import { FiSearch } from "react-icons/fi";

const PersonalizeSection = () => {
  return (
    <div className="p-6 mt-6">
      {/* Heading */}
      <h2 className="text-white text-lg font-medium mb-4">
        Personalize your content
      </h2>

      {/* Card */}
      <div className="bg-gray-700 rounded-3xl p-6 flex flex-col items-start gap-4">
        {/* Search icon */}
        <div className="bg-gray-700 rounded-full p-3 flex items-center justify-center">
          <FiSearch className="text-white text-xl" />
        </div>

        {/* Text line */}
        <h3 className="text-white text-xl font-bold">
          Add your exams to get recommended content
        </h3>

        {/* Button */}
        <button className="bg-slate-600 hover:bg-slate-800 text-white px-4 py-2 rounded-full font-semibold">
          Add Standardized Exams
        </button>
      </div>
    </div>
  );
};

export default PersonalizeSection;
