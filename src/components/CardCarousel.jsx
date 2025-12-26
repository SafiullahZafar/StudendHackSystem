import { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "../images/image_2.jpg";

export default function StudyGuidesInfinite() {
  const sliderRef = useRef(null);

  const cards = Array.from({ length: 6 });
  const allCards = [...cards, ...cards, ...cards];

  useEffect(() => {
    const slider = sliderRef.current;
    slider.scrollLeft = slider.scrollWidth / 3;
  }, []);

  const scroll = (dir) => {
    const slider = sliderRef.current;
    const cardWidth = 420;

    slider.scrollBy({
      left: dir === "right" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });

    setTimeout(() => {
    // if scrolled too far left
    if (slider.scrollLeft < slider.scrollWidth / 3 - cardWidth) {
      slider.scrollLeft += slider.scrollWidth / 3;
    }
    // if scrolled too far right
    if (slider.scrollLeft > (slider.scrollWidth / 3) * 2) {
      slider.scrollLeft -= slider.scrollWidth / 3;
    }
  }, 400);
  };

  return (
    <div className="min-h-[450px] bg-blue-50 flex items-center justify-center">
      <div className="relative w-full max-w-7xl">

        {/* LEFT BUTTON */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-10
                     bg-white p-4 rounded-full shadow hover:scale-110 transition"
        >
          <ChevronLeft />
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-10
                     bg-white p-4 rounded-full shadow hover:scale-110 transition"
        >
          <ChevronRight />
        </button>

        {/* CARDS ROW */}
        <div ref={sliderRef} className="flex gap-8 overflow-hidden ">
          {allCards.map((_, index) => (
            <div
              key={index}
              className="min-w-[300px] h-[350px] relative
                         transition-transform duration-300 hover:scale-105"
            >
              {/* PINK BACKGROUND */}
              <div className="absolute inset-0 bg-violet-500 rounded-[40px]" />

              {/* WHITE CARD */}
              <div
                className="absolute top-[90px] left-[30px] right-0 bottom-0
             bg-white shadow-xl overflow-hidden
             rounded-tl-[22px] rounded-tr-[2px]"
              >
                <img
                  src={Image}
                  alt="Study Guide"
                  className="absolute top-0 left-0 w-[120%] h-full object-cover"
                />
              </div>

              {/* HEADER ON PINK */}
              <div className="absolute top-6 left-0 right-0 text-center">
                <h1 className="text-2xl font-bold text-black">
                  Study Guides
                </h1>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
