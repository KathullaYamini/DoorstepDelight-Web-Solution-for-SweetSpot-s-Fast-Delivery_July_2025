import React, { useState, useEffect } from "react";
// Reverted to original import path for mainAdmins as requested.
import { mainAdmins } from "../data/mainAdmin"; 

const InquiriesDisplayBranchAdmin = () => {
  // Get logged-in admin's email from local storage
  const loggedInEmail = localStorage.getItem("loggedInEmail");
  
  // Find the current admin's data, or use an empty object as fallback
  // This will now rely on the actual mainAdmins import
  const currentAdmin =
    mainAdmins.find((admin) => admin.email === loggedInEmail) || {};

  const adminBranch = currentAdmin.location || "Hyderabad";
  const [selectedInquiryType, setSelectedInquiryType] = useState("All Inquiries");
  const [selectedLocation, setSelectedLocation] = useState(adminBranch);

  // Use useEffect to ensure selectedLocation is always the adminBranch
  useEffect(() => {
    setSelectedLocation(adminBranch);
  }, [adminBranch]);

  const allInquiries = [
    {
      name: "John Doe",
      email: "john.doe@example.com",
      inquiryType: "General Inquiry",
      subject: "Query about custom cakes",
      message: "I'd like to inquire about ordering a custom cake for a birthday party next month. Do you offer personalized designs?",
      location: "Hyderabad",
    },
    {
      name: "Jane Smith",
      email: "jane.smith@example.com",
      inquiryType: "Event Catering",
      subject: "Catering for a corporate event",
      message: "We are planning a corporate event for 100 guests and are interested in your catering options. Could you send us a brochure?",
      location: "Bangalore",
    },
    {
      name: "Peter Jones",
      email: "peter.j@example.com",
      inquiryType: "Delivery Inquiry",
      subject: "Late delivery of order #12345",
      message: "My order #12345 was supposed to arrive by 3 PM today but has not yet. Can you provide an update?",
      location: "Vijayawada",
    },
    {
      name: "Alice Brown",
      email: "alice.b@example.com",
      inquiryType: "Partnership Inquiry",
      subject: "Collaboration proposal",
      message: "Our marketing agency is looking for local bakeries to partner with for a social media campaign. Are you interested?",
      location: "Hyderabad",
    },
    {
      name: "Robert Green",
      email: "robert.g@example.com",
      inquiryType: "Wholesale Inquiry",
      subject: "Wholesale inquiry for our cafe",
      message: "We own a cafe in Bangalore and are looking for a reliable supplier for pastries and bread. Do you offer wholesale pricing?",
      location: "Bangalore",
    },
    {
      name: "Sarah White",
      email: "sarah.w@example.com",
      inquiryType: "General Inquiry",
      subject: "Dietary restrictions",
      message: "Do you offer gluten-free or vegan options? I have severe allergies and need to know the ingredients.",
      location: "Hyderabad",
    },
    {
      name: "Michael Lee",
      email: "michael.l@example.com",
      inquiryType: "Event Catering",
      subject: "Wedding cake inquiry",
      message: "We are getting married in six months and would like to discuss options for a multi-tiered wedding cake.",
      location: "Bangalore",
    },
      {
      name: "Gaurav Singh",
      email: "gaurav.s@example.com",
      inquiryType: "Delivery Inquiry",
      subject: "Order not received",
      message: "My order #67890 was marked as delivered but I have not received it. Please investigate.",
      location: "Chennai",
    },
    {
      name: "Priya Sharma",
      email: "priya.s@example.com",
      inquiryType: "General Inquiry",
      subject: "Opening hours query",
      message: "Could you please confirm your opening hours for the upcoming public holiday?",
      location: "Hyderabad",
    },
  ];

  const inquiryTypes = ["All Inquiries", ...new Set(allInquiries.map((iq) => iq.inquiryType))];

  const filteredInquiries = allInquiries.filter((iq) => {
    const matchesType = selectedInquiryType === "All Inquiries" || iq.inquiryType === selectedInquiryType;
    // Always filter by the admin's branch location
    const matchesLocation = iq.location === adminBranch;
    return matchesType && matchesLocation;
  });

  return (
    <div className="px-6 py-4 bg-gray-50 min-h-screen font-inter">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 pt-4 gap-4 sm:gap-0">
        <h1 className="text-3xl sm:text-4xl font-semibold font-[Parastoo] text-[rgb(59,59,79)]">
          Customer Inquiries (Branch: {adminBranch})
        </h1>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Dropdown for filtering inquiry types */}
          <select
            value={selectedInquiryType}
            onChange={(e) => setSelectedInquiryType(e.target.value)}
            className="border border-blue-400 rounded-md px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            {inquiryTypes.map((type, index) => (
              <option key={index} value={type}>
                {type}
              </option>
            ))}
          </select>

          {/* Location dropdown is now locked to the admin's branch and disabled */}
          <select
            value={selectedLocation}
            // onChange is not needed as it's disabled, but kept for consistency
            // onChange={(e) => setSelectedLocation(e.target.value)}
            disabled // Disable the dropdown for branch admin
            className="border border-blue-400 rounded-md px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-200 cursor-not-allowed"
            title="Your branch location is pre-selected and cannot be changed."
          >
            {/* Display only the admin's branch as an option */}
            <option value={adminBranch}>
              {adminBranch} (Your Branch)
            </option>
          </select>
        </div>
      </div> 

      {/* Inquiry Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredInquiries.length > 0 ? (
          filteredInquiries.map((iq, idx) => (
            <div
              key={idx}
              className="bg-white border border-blue-100 rounded-xl p-5 shadow-md hover:shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold text-blue-600">
                {iq.name}{" "}
                <span className="text-sm text-gray-500">({iq.location})</span>
              </h3>
              <p className="mt-1 text-sm text-gray-600 font-medium">
                Type: <span className="text-gray-700">{iq.inquiryType}</span>
              </p>
              <p className="mt-1 text-sm text-gray-600 font-medium">
                Subject: <span className="text-gray-700">{iq.subject}</span>
              </p>
              <p className="mt-2 text-gray-700 italic">"{iq.message}"</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-lg col-span-full text-center py-8">
            No inquiries found for your branch ({adminBranch}) matching your filters.
          </p>
        )}
      </div>
    </div>
  );
};

export default InquiriesDisplayBranchAdmin;
