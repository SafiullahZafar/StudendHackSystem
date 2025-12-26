import { useRef, useState, useEffect } from "react";
import { MoreVertical, ChevronRight, ChevronLeft } from "lucide-react";

const cards = [
  { title: "Quizlet basics", count: "11 cards", author: "by Quizlet" },
  { title: "Common Quizlet questions", count: "15 cards", author: "by Quizlet" },
  { title: "Effective study strategies", count: "12 cards", author: "by Quizlet" },
  { title: "Mastering flashcards", count: "18 cards", author: "by Quizlet" },
  { title: "Learning faster", count: "14 cards", author: "by Quizlet" },
];

export default function DashboardCards() {
  const scrollRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanLeft(el.scrollLeft > 10);
    setCanRight(el.scrollLeft < max - 10);
  };

  useEffect(() => {
    updateButtons();
    const el = scrollRef.current;
    el.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", updateButtons);
    return () => {
      el.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, []);

  const scroll = (dir) => {
    scrollRef.current.scrollBy({
      left: dir === "right" ? 320 : -320,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full bg-gray-800 p-6 text-white overflow-hidden">
      {/* Header */}
      <p className="text-sm text-gray-400 mb-1">Staff picks</p>
      <h2 className="text-xl font-semibold mb-4">
        Try out these flashcard sets
      </h2>

      {/* LEFT BUTTON */}
      {canLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10
                     bg-black/40 hover:bg-black/60 p-2 rounded-full"
        >
          <ChevronLeft />
        </button>
      )}

      {/* RIGHT BUTTON */}
      {canRight && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10
                     bg-black/40 hover:bg-black/60 p-2 rounded-full"
        >
          <ChevronRight />
        </button>
      )}

      {/* SCROLL AREA */}
      <div className="overflow-hidden">
        <div
          ref={scrollRef}
          className="flex gap-5 scroll-smooth"
          style={{
            overflowX: "scroll",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {/* hide scrollbar (webkit) */}
          <style>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {cards.map((card, i) => (
            <div
              key={i}
              className="w-[300px] shrink-0 h-[170px]
                         rounded-2xl bg-white/10 backdrop-blur-md
                         p-5 flex flex-col justify-between"
            >
              <div className="flex justify-between">
                <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center">
                  <div className="w-4 h-6 border-2 border-white/50 rounded-sm rotate-12" />
                </div>
                <MoreVertical className="w-5 h-5 text-white/70" />
              </div>

              <div>
                <h3 className="text-lg font-semibold">{card.title}</h3>
                <p className="text-sm text-gray-300">
                  {card.count} · {card.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
