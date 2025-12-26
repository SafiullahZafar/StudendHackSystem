import React, { useState } from "react";
import DashboardNav from "../components/DashboardNav";
import Sidebar from "../components/Sidebar";
import { FiBookOpen } from "react-icons/fi";
import PersonalizeSection from "../components/Sections/PersonalizedSection";
import FlashcardsSection from "../components/Sections/FlashcardsSection";
import DashboardCards from "../components/DashboardCards";
import DashboardStudy from "../components/DashBoardStudy";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    // ROOT: hard stop horizontal overflow
    <div className="bg-gray-800 min-h-screen text-white overflow-x-hidden">
      
      {/* Sidebar (FIXED) */}
      <Sidebar isOpen={sidebarOpen} />

      {/* Main content */}
      <div
        className={`pt-20 transition-all duration-300
          ${sidebarOpen ? "ml-56" : "ml-16"}`}
      >
        {/* Content wrapper */}
        <div className="px-8 w-full flex flex-col gap-10">

          <DashboardNav toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

          {/* Recents */}
          <section>
            <h1 className="text-2xl font-semibold mb-4">Recents</h1>
            <div className="flex items-start gap-3">
              <div className="bg-gray-700 p-3 rounded-md">
                <FiBookOpen className="text-xl" />
              </div>
              <div>
                <h3 className="font-semibold">uyu</h3>
                <span className="text-sm text-gray-300">
                  2 cards · by you
                </span>
              </div>
            </div>
          </section>

          <PersonalizeSection />
          <DashboardCards />
          <DashboardStudy />
          <FlashcardsSection />

          {/* Footer */}
          <footer className="flex justify-between py-6 text-gray-400">
            <div className="flex gap-4">
              <span>Privacy</span>
              <span>Terms</span>
            </div>
            <span>English (UK)</span>
          </footer>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
