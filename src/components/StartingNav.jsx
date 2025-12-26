import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  GoBook,
  GoChecklist,
  GoPencil,
  GoLightBulb,
  GoPeople,
  GoRocket,
  GoMortarBoard,
  GoChevronRight,
  GoBeaker,
  GoSearch
} from "react-icons/go";
import {
  MdDashboard,
  MdSync,
  MdLiveTv,
  MdPublic,
  MdLanguage,
  MdCalculate,
} from "react-icons/md";

const StartingNav = () => {
  const navigate = useNavigate();

  const [studyOpen, setStudyOpen] = useState(false);
  const [subjectOpen, setSubjectOpen] = useState(false);

  const studyRef = useRef(null);
  const subjectRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        studyRef.current &&
        !studyRef.current.contains(e.target) &&
        subjectRef.current &&
        !subjectRef.current.contains(e.target)
      ) {
        setStudyOpen(false);
        setSubjectOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white fixed w-full top-0 z-50 border-b shadow-sm">
      <nav className="flex items-center relative px-6 py-3 gap-12">
        {/* Logo */}
        <h2 className="text-blue-700 text-2xl font-bold py-2 cursor-pointer">
          Quizlet
        </h2>

        {/* STUDY TOOLS */}
        <div ref={studyRef} className="relative">
          <h4
            onClick={() => {
              setStudyOpen(!studyOpen);
              setSubjectOpen(false);
            }}
            className="font-semibold py-2 cursor-pointer flex items-center gap-1 text-sm"
          >
            Study tools <span className="text-xs">⌄</span>
          </h4>

          {studyOpen && (
            <div className="absolute left-0 top-full mt-1 w-56 bg-white rounded-xl shadow-lg border p-2 z-50">
              <p className="text-gray-400 text-xs font-semibold mb-1 px-2">
                STUDENTS
              </p>
              <SidebarItem icon={<GoBook />} label="Flashcards" />
              <SidebarItem icon={<MdSync />} label="Learn" />
              <SidebarItem icon={<GoChecklist />} label="Study Guides" />
              <SidebarItem icon={<GoPencil />} label="Test" />
              <SidebarItem icon={<GoLightBulb />} label="Expert solutions" />
              <SidebarItem icon={<GoPeople />} label="Study groups" />

              <hr className="my-1" />

              <p className="text-gray-400 text-xs font-semibold mb-1 px-2">
                TEACHERS
              </p>
              <SidebarItem icon={<MdLiveTv />} label="Live" />
              <SidebarItem icon={<GoRocket />} label="Blast" />
              <SidebarItem icon={<MdDashboard />} label="Categories" />
            </div>
          )}
        </div>

        {/* SUBJECT AREAS */}
        <div ref={subjectRef} className="relative">
          <h4
            onClick={() => {
              setSubjectOpen(!subjectOpen);
              setStudyOpen(false);
            }}
            className="font-semibold py-2 cursor-pointer flex items-center gap-1 text-sm"
          >
            Subject areas <span className="text-xs">⌄</span>
          </h4>

          {subjectOpen && (
            <div className="absolute left-0 top-full mt-1 w-[420px] bg-white rounded-xl shadow-lg border flex z-50">
              {/* LEFT */}
              <div className="w-1/2 border-r p-2">
                <SubjectItem icon={<GoMortarBoard />} label="GCSE" active />
                <SubjectItem icon={<GoMortarBoard />} label="A Levels" />
                <SubjectItem icon={<MdPublic />} label="Arts & Humanities" />
                <SubjectItem icon={<MdLanguage />} label="Languages" />
                <SubjectItem icon={<MdCalculate />} label="Maths" />
                <SubjectItem icon={<GoBeaker />} label="Science" />
                <SubjectItem icon={<MdPublic />} label="Social Sciences" />
                <SubjectItem icon={<MdPublic />} label="Other" />
              </div>

              {/* RIGHT */}
              <div className="w-1/2 p-3 text-sm">
                <p className="py-1 hover:underline cursor-pointer">Maths</p>
                <p className="py-1 hover:underline cursor-pointer">Biology</p>
                <p className="py-1 hover:underline cursor-pointer">Chemistry</p>
                <p className="py-1 hover:underline cursor-pointer">Physics</p>
                <p className="py-1 hover:underline cursor-pointer">French</p>
                <p className="py-1 text-blue-600 font-medium cursor-pointer">
                  View all
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Search */}
<div className="relative w-6/12">
  {/* Search icon */}
  <GoSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

  {/* Input */}
  <input
    className="h-10 w-full bg-blue-50 rounded-lg pl-10 pr-3 text-sm outline-none focus:ring-1 focus:ring-blue-400"
    placeholder="Search study guides"
  />
</div>


        <div className="ml-auto flex items-center gap-6">
          {/* Create */}
          <div className="flex items-center text-blue-600 cursor-pointer text-sm">
            <span className="text-xl font-medium">+</span>
            <span className="px-1">Create</span>
          </div>

          {/* Login */}
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 hover:bg-blue-600 rounded-full text-white px-3 py-1 text-sm font-semibold"
          >
            Log in
          </button>
        </div>
      </nav>
    </div>
  );
};

/* STUDY ITEM */
const SidebarItem = ({ icon, label }) => (
  <div className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 cursor-pointer text-sm">
    <span className="text-lg text-blue-600">{icon}</span>
    <span className="font-medium">{label}</span>
  </div>
);

/* SUBJECT ITEM */
const SubjectItem = ({ icon, label, active }) => (
  <div
    className={`flex items-center justify-between px-2 py-2 rounded cursor-pointer text-sm
      ${active ? "bg-gray-100 font-semibold" : "hover:bg-gray-100"}
    `}
  >
    <div className="flex items-center gap-2">
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </div>
    <GoChevronRight className="text-gray-400" />
  </div>
);

export default StartingNav;