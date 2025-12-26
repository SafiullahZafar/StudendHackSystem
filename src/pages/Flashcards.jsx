import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaGlobe } from "react-icons/fa";
import FloatingInput from "../components/Flashcards/FloatingInput";
import ActionButtons from "../components/Flashcards/ActionButtons";
import FlashcardCreator from "../components/Flashcards/FlashcardCreator";
import FlashSidebar from "../components/Flashcards/FlashSidebar";
import FlashNavBar from "../components/Flashcards/FlashNavBar";

const Flashcards = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Initialize React Hook Form
  const { register, watch } = useForm();
  const titleValue = watch("title", ""); // get current value of 'title'

  return (
    <div className="flex bg-gray-800 min-h-screen text-white">
      {/* Sidebar */}
      <FlashSidebar isOpen={sidebarOpen} />

      {/* Main content */}
      <div className={`flex-1 transition-all pt-20 ${sidebarOpen ? "ml-56" : "ml-16"} px-8 flex flex-col`}>
        {/* Navbar */}
        <FlashNavBar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Header */}
       <div className="sticky top-0 left-0 w-full z-50 bg-gray-800 p-4 gap-4 flex flex-col sm:flex-row sm:items-center sm:justify-between shadow-md">
  <h1 className="text-2xl sm:text-3xl font-semibold">
    Create a new flashcard set
  </h1>

  <div className="flex gap-5 self-end sm:self-auto">
    <button className="px-4 py-2 rounded-full bg-gray-600 hover:bg-gray-700 text-white">
      Create
    </button>
    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-white">
      Create and Practice
    </button>
  </div>
</div>

        {/* Public button */}
        <div className="bg-gray-600 m-3 hover:bg-gray-700 text-sm font-medium w-fit rounded-full p-1 px-3 gap-3 flex cursor-pointer">
          <FaGlobe className="text-gray-50" />
          <h4>Public</h4>
        </div>

        {/*Floating Input */}
        <div className="flex flex-col items-center">
          <FloatingInput
            register={register}
            name="title"
            label="Title"
            helper={titleValue ? "" : `Enter a title,like"Biology _ Chapter 22: Evolution"`}
          />
          <input type="text" placeholder="Add a description..." className="bg-gray-700 py-9 px-3 w-full outline-none focus:border-2 focus:border-blue-400 rounded-lg" />
        </div>
        <ActionButtons />
        <FlashcardCreator />
      </div>
    </div>
  );
};

export default Flashcards;
