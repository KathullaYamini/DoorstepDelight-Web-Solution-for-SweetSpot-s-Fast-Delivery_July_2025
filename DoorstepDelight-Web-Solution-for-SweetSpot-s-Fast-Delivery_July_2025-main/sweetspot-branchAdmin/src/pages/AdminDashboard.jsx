import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";
import SalesChart from "../components/admindashboard/SalesChart";
import StatsCards from "../components/admindashboard/StatsCards";
import StoreOverview from "../components/admindashboard/StoreOverview";
import ActivityFeed from "../components/admindashboard/ActivityFeed";
import Notifications from "../components/admindashboard/Notifications";
import { mainAdmins } from "../data/mainAdmin";

const AdminDashboard = () => {
  const { adminName } = useContext(UserContext);
  const [greeting, setGreeting] = useState("");
  const loggedInEmail = localStorage.getItem("loggedInEmail");
  const currentAdmin =
    mainAdmins.find((admin) => admin.email === loggedInEmail) || {};
  const adminLocation = currentAdmin.location || "Hyderabad";
  const [selectedLocation, setSelectedLocation] = useState(adminLocation);

  useEffect(() => {
    setSelectedLocation(adminLocation);
  }, [adminLocation]);

  useEffect(() => {
    const hour = new Date().getHours();
    let timeGreeting = "Hello";

    if (hour < 12) timeGreeting = "Good Morning";
    else if (hour < 18) timeGreeting = "Good Afternoon";
    else timeGreeting = "Good Evening";

    const nameFromStorage = localStorage.getItem("adminName");
    const name = nameFromStorage || adminName || "Admin";
    setGreeting(`${timeGreeting}, ${name}`);
  }, [adminName]);

  return (
    <div className="px-6 py-6 bg-white min-h-screen transition-all duration-300">
      {/* Greeting + Dropdown */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h1 className="text-5xl font-[Parastoo] text-[rgba(59,59,79,0.66)] mb-4 md:mb-0">
          {greeting}
        </h1>

        {/* Store Dropdown - BLUE theme */}
        <select
          value={selectedLocation}
          disabled
          className="border border-blue-300 rounded-md px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-300 bg-gray-200 cursor-not-allowed text-[rgb(59,59,79)]"
          title="Your branch location is pre-selected and cannot be changed."
        >
          <option value={adminLocation}>
            {adminLocation} (Your Branch)
          </option>
        </select>
      </div>

      {/* Stats Cards */}
      <StatsCards store={selectedLocation} />

      {/* Sales Chart */}
      <div className="w-full mt-10">
        <SalesChart store={selectedLocation} />
      </div>

      {/* Activity Feed + Notifications + Store Overview */}
      {selectedLocation !== "All" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          <div className="md:col-span-1">
            <ActivityFeed store={selectedLocation} />
          </div>
          <div className="md:col-span-1">
            <Notifications store={selectedLocation} />
          </div>
          <div className="md:col-span-1">
            <StoreOverview store={selectedLocation} />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
