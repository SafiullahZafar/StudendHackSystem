import React from "react";
import { FiMenu, FiSearch, FiPlus } from "react-icons/fi";

const FlashNavBar = ({toggleSidebar}) => {
  return (
    <div className="top-0 absolute left-0 w-full h-16 bg-gray-800 border-b border-gray-800 flex items-center px-4 z-50">

      {/* Left icons */}
      <div className="flex items-center gap-3">
        <div className="bg-gray-800 p-2 rounded-full cursor-pointer" onClick={toggleSidebar}>
          <FiMenu className="text-white text-xl" />
        </div>

        <div className="bg-gray-800 p-2 rounded-full cursor-pointer">
          <FiSearch className="text-white text-xl font-bold" />
        </div>
      </div>

      {/* Search bar */}
<div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                w-full max-w-xl">
  <div className="relative">
    <input
      type="text"
      placeholder="Search"
      className="w-full bg-gray-700 rounded-md text-gray-300
                 pl-10 pr-4 py-2 outline-none
                 focus:ring-2 focus:ring-blue-400"
    />
    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2
                         text-gray-100 text-lg" />
  </div>
</div>

      {/* Right buttons */}
      <div className="flex items-center gap-4 ml-auto">
       {/* Plus button */}
<button className="bg-blue-500 hover:bg-blue-600 text-white 
                   w-10 h-10 rounded-full text-4xl
                   flex items-center justify-center">
  +
</button>


        {/* Free trial */}
        <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold">
          Free trial
        </button>
      </div>
    </div>
  );
};

export default FlashNavBar;
