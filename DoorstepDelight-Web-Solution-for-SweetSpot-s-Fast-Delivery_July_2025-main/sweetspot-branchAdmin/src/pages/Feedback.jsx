import React, { useState } from "react";
// NOTE: The original import path "../data/mainAdmin" could not be resolved in the compilation environment.
// Please verify and correct the path to your mainAdmin file in your project.
// import { mainAdmins } from "../data/mainAdmin"; 

// A placeholder for mainAdmins to prevent compilation errors.
// In your actual application, ensure the 'mainAdmin' file is correctly located and imported.
const mainAdmins = []; 

const Feedback = () => {
  // Reverted to original method of getting loggedInEmail from localStorage
  const loggedInEmail = localStorage.getItem("loggedInEmail");
  // currentAdmin will be an empty object if mainAdmins is empty or email not found
  const currentAdmin =
    mainAdmins.find((admin) => admin.email === loggedInEmail) || {};

  // Same logic as Customers
  const adminLocation = currentAdmin.location || "Hyderabad";
  const [selectedCity] = useState(adminLocation);

  const allFeedbacks = [
    { name: "Kiran Rao", message: "Loved the chocolate cake! Fast delivery too.", location: "Hyderabad", rating: 5 },
    { name: "Ayesha Malhotra", message: "Packaging was beautiful and taste was perfect!", location: "Vijayawada", rating: 4 },
    { name: "Ravi Teja", message: "The Black Forest cake was fresh and amazing!", location: "Hyderabad", rating: 5 },
    { name: "Sneha Patil", message: "Easy ordering experience and great customer service.", location: "Bangalore", rating: 4 },
    { name: "Ajay Kumar", message: "My daughter loved the unicorn cake design!", location: "Vijayawada", rating: 5 },
    { name: "Nikita Sharma", message: "Custom message was beautifully done on the cake.", location: "Hyderabad", rating: 4 },
    { name: "Rahul Yadav", message: "Delivery was delayed but cake was delicious!", location: "Bangalore", rating: 3 },
    { name: "Megha Jain", message: "Frosting was just the right amount, perfect sweetness!", location: "Bangalore", rating: 5 },
    { name: "Deepika Reddy", message: "Thank you for handling last-minute order so well.", location: "Hyderabad", rating: 4 },
  ];

  const filteredFeedbacks = allFeedbacks.filter((f) => f.location === selectedCity);

  return (
    <div className="px-6 py-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-semibold font-[Parastoo] text-[rgb(59,59,79)]">
          Customer Feedback
        </h1>

        {/* EXACT SAME DROPDOWN AS CUSTOMERS */}
        <select
          value={selectedCity}
          disabled
          className="border border-blue-400 rounded-md px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-200 cursor-not-allowed"
          title="Your branch location is pre-selected and cannot be changed."
        >
          <option value={adminLocation}>
            {adminLocation} (Your Branch)
          </option>
        </select>
      </div>

      {/* Feedback Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredFeedbacks.length > 0 ? (
          filteredFeedbacks.map((fb, idx) => (
            <div
              key={idx}
              className="bg-white border border-blue-100 rounded-xl p-5 shadow-md hover:shadow-lg transition" // Updated border color
            >
              <h3 className="text-lg font-semibold text-blue-600"> {/* Updated text color */}
                {fb.name} <span className="text-sm text-gray-500">({fb.location})</span>
              </h3>
              <div className="mt-1 text-yellow-500">
                {"★".repeat(fb.rating) + "☆".repeat(5 - fb.rating)}
              </div>
              <p className="mt-2 text-gray-700 italic">{fb.message}</p> {/* Updated text color */}
            </div>
          ))
        ) : (
          <p className="text-gray-500">No feedback found for {selectedCity}.</p>
        )}
      </div>
    </div>
  );
};

export default Feedback;
