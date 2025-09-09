import React, { useState, useEffect } from "react";
import { mainAdmins } from "../data/mainAdmin";

const agents = ["Arjun", "Pooja", "Teja", "Simran"];
const statuses = ["Pending", "In Transit", "Delivered", "Failed"];

const initialDeliveries = [
  {
    id: "#1234",
    customer: "Saanvi",
    city: "Hyderabad",
    status: "Pending",
    agent: "Arjun",
    date: "24 July 2025",
  },
  {
    id: "#1235",
    customer: "Ravi",
    city: "Vijayawada",
    status: "In Transit",
    agent: "Pooja",
    date: "24 July 2025",
  },
  {
    id: "#1236",
    customer: "Ayesha",
    city: "Bangalore",
    status: "Delivered",
    agent: "Teja",
    date: "23 July 2025",
  },
  {
    id: "#1237",
    customer: "Rahul",
    city: "Hyderabad",
    status: "Failed",
    agent: "Simran",
    date: "22 July 2025",
  },
];

const Delivery = () => {
  const loggedInEmail = localStorage.getItem("loggedInEmail");
  const currentAdmin =
    mainAdmins.find((admin) => admin.email === loggedInEmail) || {};

  const adminLocation = currentAdmin.location || "Hyderabad";
  const [selectedCity] = useState(adminLocation);
  const [deliveries, setDeliveries] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("deliveries");
    if (saved) {
      setDeliveries(JSON.parse(saved));
    } else {
      setDeliveries(initialDeliveries);
      localStorage.setItem("deliveries", JSON.stringify(initialDeliveries));
    }
  }, []);

  const handleChange = (index, field, value) => {
    const updated = [...deliveries];
    updated[index][field] = value;
    setDeliveries(updated);
  };

  const handleUpdate = (index) => {
    const updated = [...deliveries];
    localStorage.setItem("deliveries", JSON.stringify(updated));
    setDeliveries(updated);
    alert("✅ Delivery updated successfully!");
  };

  const filtered = deliveries.filter((d) => d.city === selectedCity);

  return (
    <div className="px-6 py-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-semibold font-[Parastoo] text-[rgb(59,59,79)]">
          Delivery Tracking
        </h1>

        {/* Locked Branch Dropdown */}
        <select
          value={selectedCity}
          disabled
          className="border border-blue-400 rounded-md px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-200 cursor-not-allowed"
          title="Your branch location is pre-selected and cannot be changed."
        >
          <option value={adminLocation}>{adminLocation} (Your Branch)</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl shadow-md border border-blue-100 bg-white">
        <table className="min-w-full text-sm md:text-base divide-y divide-blue-100">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-3 text-left">🧾 Order ID</th>
              <th className="px-4 py-3 text-left">👤 Customer</th>
              <th className="px-4 py-3 text-left">📍 City</th>
              <th className="px-4 py-3 text-left">🛵 Status</th>
              <th className="px-4 py-3 text-left">🚚 Agent</th>
              <th className="px-4 py-3 text-left">📅 Estimated</th>
              <th className="px-4 py-3 text-left">✏️ Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-blue-50">
            {filtered.map((item, idx) => {
              const globalIndex = deliveries.findIndex((d) => d.id === item.id);
              return (
                <tr
                  key={idx}
                  className="hover:bg-blue-50 transition duration-150"
                >
                  <td className="px-4 py-3">{item.id}</td>
                  <td className="px-4 py-3">{item.customer}</td>
                  <td className="px-4 py-3">{item.city}</td>
                  <td className="px-4 py-3">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleChange(globalIndex, "status", e.target.value)
                      }
                      className="border border-gray-300 p-1 rounded text-sm"
                    >
                      {statuses.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={item.agent}
                      onChange={(e) =>
                        handleChange(globalIndex, "agent", e.target.value)
                      }
                      className="border border-gray-300 p-1 rounded text-sm"
                    >
                      {agents.map((agent) => (
                        <option key={agent}>{agent}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">{item.date}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleUpdate(globalIndex)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm shadow-sm"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Delivery;
