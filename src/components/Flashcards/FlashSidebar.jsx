import {
  FiHome,
  FiFolder,
  FiBell,
  FiPlus,
  FiBookOpen,
  FiStar,
} from "react-icons/fi";
import FlashSidebarItem from "./FlashSidebaritem";

const FlashSidebar = ({ isOpen }) => {
  return (
    <>
      {/* Overlay — MOBILE ONLY */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" />
      )}

      <aside
        className={`
          fixed top-16 left-0 z-40
          h-[calc(100vh-64px)]
          bg-gray-800 border-r border-gray-700
          transition-transform duration-300 ease-in-out
          w-56
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex flex-col py-4 overflow-y-auto">
          <FlashSidebarItem icon={<FiHome />} text="Home" link="/dashboard" />
          <FlashSidebarItem icon={<FiFolder />} text="Your Library" link="/library" />
          <FlashSidebarItem icon={<FiBell />} text="Notifications" link="/notifications" />

          <hr className="my-2 border-gray-600" />

          <p className="px-4 text-xs text-gray-300 font-semibold uppercase">
            Your folders
          </p>
          <FlashSidebarItem icon={<FiPlus />} text="New folder" link="/new-folder" />

          <hr className="my-2 border-gray-600" />

          <p className="px-4 text-xs text-gray-300 font-semibold uppercase">
            Start here
          </p>
          <FlashSidebarItem icon={<FiBookOpen />} text="Flashcards" link="/flashcards" />
          <FlashSidebarItem icon={<FiStar />} text="Expert solutions" link="/expert-solutions" />
        </div>
      </aside>
    </>
  );
};

export default FlashSidebar;
