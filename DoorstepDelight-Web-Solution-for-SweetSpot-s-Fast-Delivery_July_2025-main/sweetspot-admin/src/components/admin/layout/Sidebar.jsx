import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Package,
  PlusCircle,
  Users,
  MessageSquare,
  Gift,
  Truck,
  BarChart2,
  Settings,
  User,
  Store,
  LogOut,
  Menu,
} from "lucide-react";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeShimmer, setActiveShimmer] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("adminName");
    navigate("/login");
  };

  const handleLinkClick = (path) => {
    setActiveShimmer(path);
    setTimeout(() => setActiveShimmer(null), 1000);
  };

  const links = [
    { name: "Dashboard", path: "/", icon: <Home size={20} /> },
    { name: "Orders", path: "/orders", icon: <Package size={20} /> },
    { name: "Products", path: "/products", icon: <Package size={20} /> },
    { name: "Add Admin", path: "/add-admin", icon: <User size={20} /> },
    { name: "Add Product", path: "/add-product", icon: <PlusCircle size={20} /> },
    { name: "Customers", path: "/customers", icon: <Users size={20} /> },
    { name: "Feedback", path: "/feedback", icon: <MessageSquare size={20} /> },
    { name: "Inquiries", path: "/inquiries", icon: <MessageSquare size={20} /> },
    { name: "Offers", path: "/offers", icon: <Gift size={20} /> },
    { name: "Delivery", path: "/delivery", icon: <Truck size={20} /> },
    { name: "Analytics", path: "/analytics", icon: <BarChart2 size={20} /> },
    { name: "Store", path: "/store-management", icon: <Store size={20} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
    { name: "Profile", path: "/profile", icon: <User size={20} /> },
  ];

  return (
    <div
      className={`${
        isOpen ? "w-64" : "w-16"
      } bg-[rgba(239,62,62,0.9)] text-white h-screen sticky top-0 left-0 z-50 transition-all duration-300 ease-in-out flex flex-col shadow-xl`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className={`font-bold transition-all duration-300 ${isOpen ? 'text-xl' : 'text-sm'}`}>
          {isOpen ? "SweetSpot" : "SS"}
        </div>
        <button
          onClick={toggleSidebar}
          className="p-1.5 hover:bg-white/10 rounded-lg transition-colors duration-200"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <div className="space-y-1 px-3">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={`
                  group flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-200 relative overflow-hidden
                  ${
                    isActive
                      ? "bg-white text-gray-800 shadow-lg transform scale-105"
                      : "text-white/90 hover:bg-white/10 hover:text-white hover:scale-105"
                  }
                  ${activeShimmer === link.path ? "animate-pulse" : ""}
                  ${!isOpen ? "justify-center" : ""}
                `}
                title={!isOpen ? link.name : ""}
              >
                <span className={`flex-shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {link.icon}
                </span>
                {isOpen && (
                  <span className="text-sm font-semibold tracking-wide truncate">
                    {link.name}
                  </span>
                )}
                {/* Active indicator */}
                {isActive && (
                  <div className="absolute right-0 top-0 bottom-0 w-1 rounded-l-full" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Logout Button */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={() => {
            handleLinkClick("logout");
            setTimeout(handleLogout, 1000);
          }}
          className={`
            w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white text-gray-800 font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-200 shadow-lg group
            ${activeShimmer === "logout" ? "animate-pulse" : ""}
            ${!isOpen ? "justify-center" : ""}
          `}
          title={!isOpen ? "Logout" : ""}
        >
          <LogOut size={18} className="flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
          {isOpen && <span className="text-sm">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;