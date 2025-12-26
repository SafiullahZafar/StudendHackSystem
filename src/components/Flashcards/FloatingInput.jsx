import { useState } from "react";

export default function FloatingInput({ register, name, label, helper }) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative m-3 w-full">
      <input
        {...register(name)}
        type="text"
        className="w-full h-16 bg-gray-700 text-white
                   rounded-lg border-none
                   px-3 pt-6 pb-3
                   focus:border-blue-500 focus:ring-2 focus:ring-blue-400
                   outline-none"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />

      {/* Title */}
      <label
        className={`absolute left-3 text-white transition-all duration-200
          ${focused ? "top-2 text-xs" : "top-6 text-base"}
        `}
      >
        {label}
      </label>

      {/* Helper text (only when focused & empty) */}
      {focused && (
        <span className="absolute left-3 top-6 text-gray-400">
          {helper}
        </span>
      )}
    </div>
  );
}
