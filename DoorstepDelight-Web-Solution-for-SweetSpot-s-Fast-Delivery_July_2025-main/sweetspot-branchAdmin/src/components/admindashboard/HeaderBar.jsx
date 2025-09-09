import React, { useContext } from "react"; // Reverted to original import for useContext
import { Search, Sun, Moon } from "lucide-react"; // Retaining lucide-react as agreed
import { UserContext } from "../../../context/UserContext"; // Reverted to original UserContext import

const HeaderBar = ({ darkMode, toggleDarkMode }) => {
  const { adminName } = useContext(UserContext); // Reverted to original useContext hook

  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12
      ? "Good Morning"
      : currentHour < 18
      ? "Good Afternoon"
      : "Good Evening";

  return (
    <div className="flex items-center justify-between px-4 py-2 mb-4 border-b border-gray-200 dark:border-gray-700">
      {/* Greeting */}
      <div className="text-[rgb(59,59,79)] text-2xl font-bold font-['Parastoo']">
        {greeting}, {adminName || "Admin"} 👋 {/* Added || "Admin" fallback for adminName */}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-2 rounded-md bg-white border border-gray-300 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-200 dark:bg-[#1f2937] dark:text-white"
          />
          <Search className="absolute right-3 top-2.5 text-gray-500 dark:text-white" />
        </div>

        {/* Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full bg-white text-blue-500 hover:bg-blue-100 dark:bg-[#1f2937] dark:text-white"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  );
};

export default HeaderBar;
