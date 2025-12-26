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

export default SubjectItem;