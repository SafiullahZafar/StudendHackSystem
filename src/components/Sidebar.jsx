import SidebarItem from "./SidebarItem"; // make sure path is correct
import { FiHome, FiFolder, FiBell, FiPlus, FiBookOpen, FiStar } from "react-icons/fi";

const Sidebar = ({ isOpen }) => {
  return (
    <div
      className={`fixed top-16 left-0 h-[calc(100vh-64px)] bg-gray-800 border-r border-gray-800
                 transition-all duration-300 ${isOpen ? "w-56" : "w-16"}`}
    >
      <div className="flex flex-col py-4">
        {/* Main items */}
        <SidebarItem icon={<FiHome />} text="Home" isOpen={isOpen} link="/dashboard" />
        <SidebarItem icon={<FiFolder />} text="Your Library" isOpen={isOpen} link="/library" />
        <SidebarItem icon={<FiBell />} text="Notifications" isOpen={isOpen} link="/notifications" />

        <hr className="my-2 border-gray-600" />

        {/* Your folders */}
        {isOpen && (
          <p className="px-4 text-xs text-gray-300 font-semibold uppercase">Your folders</p>
        )}
        <SidebarItem icon={<FiPlus />} text="New folder" isOpen={isOpen} link="/new-folder" />

        <hr className="my-2 border-gray-600" />

        {/* Start here */}
        {isOpen && (
          <p className="px-4 text-xs text-gray-300 font-semibold uppercase">Start here</p>
        )}
        <SidebarItem icon={<FiBookOpen />} text="Flashcards" isOpen={isOpen} link="/flashcards" />
        <SidebarItem icon={<FiStar />} text="Expert solutions" isOpen={isOpen} link="/expert-solutions" />
      </div>
    </div>
  );
};

export default Sidebar;
