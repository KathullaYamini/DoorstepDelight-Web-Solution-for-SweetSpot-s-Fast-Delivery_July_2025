import React from "react";
// Replaced react-icons/fa with lucide-react for icon consistency
import { DollarSign, ShoppingCart, Users, PackageOpen } from "lucide-react"; 

const mockData = {
  All: {
    revenue: "₹2,45,000",
    orders: 845,
    customers: 520,
    products: 180,
  },
  Hyderabad: {
    revenue: "₹95,000",
    orders: 320,
    customers: 180,
    products: 60,
  },
  Vijayawada: {
    revenue: "₹75,000",
    orders: 280,
    customers: 160,
    products: 55,
  },
  Bangalore: {
    revenue: "₹75,000",
    orders: 245,
    customers: 180,
    products: 65,
  },
};

const StatsCards = ({ store }) => {
  // This line continues to use your original mockData based on the 'store' prop.
  const data = mockData[store] || mockData["All"];

   const cards = [
    {
      // Changed icon to DollarSign from lucide-react
      icon: <DollarSign className="text-white text-xl" />, 
      label: "Revenue",
      // Changed background color to a primary blue shade
      bg: "bg-blue-600", // Unified to a single blue shade
      value: data.revenue, // Value dynamically taken from original mockData
    },
    {
      // Changed icon to ShoppingCart from lucide-react
      icon: <ShoppingCart className="text-white text-xl" />, 
      label: "Orders",
      // Changed background color to a slightly different blue shade
      bg: "bg-blue-600", // Unified to a single blue shade
      value: data.orders, // Value dynamically taken from original mockData
    },
    {
      // Changed icon to Users from lucide-react
      icon: <Users className="text-white text-xl" />, 
      label: "Customers",
      // Changed background color to another blue shade
      bg: "bg-blue-600", // Unified to a single blue shade
      value: data.customers, // Value dynamically taken from original mockData
    },
    {
      // Changed icon to PackageOpen from lucide-react
      icon: <PackageOpen className="text-white text-xl" />, 
      label: "Products",
      // Changed background color to a lighter blue shade
      bg: "bg-blue-600", // Unified to a single blue shade
      value: data.products, // Value dynamically taken from original mockData
    },
  ];


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`p-5 rounded-xl text-white shadow-md hover:scale-[1.02] transition-transform duration-300 ${card.bg}`}
        >
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">{card.value}</div>
            <div className="p-2 rounded-full bg-white bg-opacity-20">{card.icon}</div>
          </div>
          <div className="mt-2 text-sm">{card.label}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
