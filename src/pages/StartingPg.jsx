import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import StartingNav from "../components/StartingNav";
import CardCarousel from "../components/CardCarousel";
import StartingCard from "../components/StartingCard";
import InfiniteFlashcards from "../components/FlashcardCard";
import FooterStarting from "../components/FooterStarting";

const StartingPg = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-blue-50 relative overflow-visible">
      <StartingNav />
      <div className="top-24 relative">
      <h1 className="flex justify-center my-10 text-[43px] font-bold">
        How do you want to study?
      </h1>
      <h3 className="flex text-center max-w-3xl mx-auto my-5 text-xl">
        Master whatever you’re learning with Quizlet’s interactive flashcards, practice tests and study activities.
      </h3>
      <div className="flex justify-center">
        <button
          onClick={() => navigate("/signup")}
          className="bg-blue-500 hover:bg-blue-600 py-[10px] px-5 text-white rounded-full font-semibold text-[17px]"
        >
          Sign up for free
        </button>
      </div>
      <h4 className="cursor-pointer text-blue-600 font-semibold flex justify-center my-2">
        I’m a teacher
      </h4>
      <div>
        <CardCarousel />
        <StartingCard/>
        <InfiniteFlashcards/>
        <FooterStarting/>
      </div>
      </div>
    </div>
  );
};

export default StartingPg;
