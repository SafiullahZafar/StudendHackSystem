import React, { useState } from "react";
import { FaArrowsAltH, FaKeyboard, FaTrash } from "react-icons/fa";

export default function ActionPanel() {
  const [suggestionsOn, setSuggestionsOn] = useState(true);

  return (
    <div className="flex items-center justify-between px-6 py-3 rounded-xl
      bg-gray-800 text-white">

      {/* Left buttons */}
      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-5 py-2 rounded-full
          bg-white/10 hover:bg-white/20 backdrop-blur">
          <span className="text-lg">+</span>
          Import
        </button>

        <button className="flex items-center gap-2 px-5 py-2 rounded-full
          bg-white/10 hover:bg-white/20 backdrop-blur">
          <span className="text-lg">+</span>
          Add diagram
          <span className="ml-1 rounded-full bg-yellow-400 p-1">
            🔒
          </span>
        </button>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-5">
        {/* Suggestions toggle (EXACT STYLE) */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-white/80">Suggestions</span>

          <button
            onClick={() => setSuggestionsOn(!suggestionsOn)}
            className={`relative w-11 h-6 rounded-full transition
              ${suggestionsOn ? "bg-blue-500" : "bg-gray-600"}`}
          >
            <span
              className={`absolute top-[2px] left-[2px] h-5 w-5 rounded-full bg-white transition
                ${suggestionsOn ? "translate-x-5" : ""}`}
            />
          </button>
        </div>

        {/* Icons */}
        <div className="flex gap-3">
          <button className="p-3 rounded-full bg-white/10 hover:bg-white/20">
            <FaArrowsAltH />
          </button>

          <button className="p-3 rounded-full bg-white/10 hover:bg-white/20">
            <FaKeyboard />
          </button>

          <button className="p-3 rounded-full bg-white/10 hover:bg-white/20">
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
}