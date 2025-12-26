import { NavLink } from "react-router-dom";

const SidebarItem = ({ icon, text, isOpen, link }) => {
  return (
    <NavLink
      to={link || "#"}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 my-2 rounded hover:bg-gray-600 ${
          isActive ? "bg-gray-900" : ""
        }`
      }
    >
      <span className="text-xl">{icon}</span>
      {isOpen && <span className="text-sm font-medium">{text}</span>}
    </NavLink>
  );
};

export default SidebarItem;
