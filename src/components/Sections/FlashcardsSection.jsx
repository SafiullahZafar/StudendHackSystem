import React from "react";
import { FiBookOpen } from "react-icons/fi";
import Image from "../../images/image_1.jpg";

const FlashcardsSection = () => {
  return (
    <div className="p-6 mt-6">
      {/* Heading */}
      <h2 className="text-white text-lg font-medium mb-3">
        Study exactly what you need
      </h2>

      {/* Card */}
      <div className="bg-gray-700 rounded-2xl p-6 flex flex-col md:flex-row items-start gap-6">
        {/* Left side: icon + text + button */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Icon */}
          <div className="bg-gray-800 rounded-full p-3 flex items-center justify-center w-fit">
            <FiBookOpen className="text-white text-xl" />
          </div>

          {/* Text */}
          <h3 className="text-white text-xl font-bold">
            Create your own flashcards
          </h3>
          <p className="text-gray-300">
            Study exactly what's on your test
          </p>

          {/* Button */}
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full font-semibold w-fit">
            Create Flashcards
          </button>
        </div>

        {/* Righ side images */}
        <div className="flex-shrink-0">
          <img
            src={Image}
            alt="Flashcards illustration"
            className="h-40 w-40 object-cover rounded-md"
          />
        </div>
      </div>
    </div>
  );
};

export default FlashcardsSection;
