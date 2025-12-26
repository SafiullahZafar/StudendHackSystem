import { MoreVertical } from "lucide-react";

export default function DashboardStudy() {
  return (
    <div className="w-full bg-gray-800 p-6 text-white">
      {/* Section title */}
      <p className="text-sm text-gray-400 mb-4">
        Switch it up with a game
      </p>

      {/* Main Card */}
      <div className="relative w-full rounded-3xl bg-white/10 backdrop-blur-md p-6 flex items-center justify-between">
        {/* Left Content */}
        <div className="max-w-[50%]">
          {/* Icon */}
          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mb-4">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="text-blue-400"
            >
              <path
                d="M12 2L15 8L22 12L15 16L12 22L9 16L2 12L9 8L12 2Z"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Text */}
          <h2 className="text-2xl font-semibold mb-2">
            Hello in different languages
          </h2>
          <p className="text-gray-300 mb-6">
            Blast correct answers before time's up
          </p>

          {/* Button */}
          <button className="px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 transition text-sm font-semibold">
            Play Blast
          </button>
        </div>

        {/* Right Image */}
        <div className="w-[45%] h-[220px] rounded-2xl overflow-hidden bg-black/20 flex items-center justify-center">
          {/* Placeholder Illustration */}
          <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 flex items-center justify-center">
            <div className="w-40 h-40 rounded-full bg-orange-500 flex items-center justify-center relative">
              <div className="w-16 h-16 rounded-full bg-blue-500" />
            </div>
          </div>
        </div>

        {/* Menu */}
        <button className="absolute top-6 right-6 text-white/70">
          <MoreVertical />
        </button>
      </div>
    </div>
  );
}