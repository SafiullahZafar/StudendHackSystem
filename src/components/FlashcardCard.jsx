import React, { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";

const setsData = [
  { title: "DISA ACAS Jun22", terms: "89 terms", creator: "gunnerrester", color: "bg-blue-500" },
  { title: "1.2 1-24 (Adjectives)", terms: "24 terms", creator: "MmeShah", color: "bg-purple-600" },
  { title: "Outline Lorenz's and Harlow's animal st...", terms: "13 terms", creator: "georgeholmes02", color: "bg-yellow-500" },
  { title: "Tort Law PGDL", terms: "182 terms", creator: "MarthaCB1", color: "bg-red-600" },
  { title: "1.3 market failure", terms: "44 terms", creator: "lizziehtu", color: "bg-pink-500" },
  { title: "Chapter 2 quotes", terms: "9 terms", creator: "sophie44x", color: "bg-indigo-600" },
];

const itemsPerPage = 6;

export default function FlashcardCard() {
  const [page, setPage] = useState(1);
  const [activeCard, setActiveCard] = useState(null); // Track which card is clicked
  const totalPages = Math.ceil(setsData.length / itemsPerPage);

  const start = (page - 1) * itemsPerPage;
  const visible = setsData.slice(start, start + itemsPerPage);

  return (
    <div className="bg-gray-50 py-12">
      <h2 className="text-center text-2xl font-semibold text-gray-900 mb-10">
        Popular flashcard sets
      </h2>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8 px-6">
        {visible.map((set, i) => (
          <div
            key={i}
            onClick={() => setActiveCard(i)} // Set active card on click
            className="relative bg-white rounded-xl border border-gray-200 px-6 py-5 cursor-pointer hover:shadow-lg transition"
          >
            {/* Active bar */}
            {activeCard === i && (
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-indigo-500 rounded-b-xl" />
            )}

            <h3 className="text-[15px] font-semibold text-gray-900 leading-[20px] mb-4 line-clamp-2">
              {set.title}
            </h3>

            <span className="inline-block text-[12px] font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-full mb-10">
              {set.terms}
            </span>

            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-full ${set.color} flex items-center justify-center text-white font-semibold text-sm`}
              >
                {set.creator[0].toUpperCase()}
              </div>
              <span className="text-[14px] font-medium text-gray-700">
                {set.creator}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-10 mt-12">
        <button onClick={() => setPage(p => Math.max(1, p - 1))}>
          <ChevronLeftIcon className="w-6 h-6 text-gray-400" />
        </button>

        <span className="text-gray-700 font-medium">
          {page}/{totalPages}
        </span>

        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))}>
          <ChevronRightIcon className="w-6 h-6 text-gray-400" />
        </button>
      </div>
    </div>
  );
}
