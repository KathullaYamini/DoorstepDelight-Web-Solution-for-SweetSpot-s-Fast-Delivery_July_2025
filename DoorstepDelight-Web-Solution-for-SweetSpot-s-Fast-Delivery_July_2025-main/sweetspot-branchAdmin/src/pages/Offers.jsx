import React, { useState } from "react";

const initialOffers = [
  {
    title: "SWEET10",
    description: "Get 10% off on all cakes above ₹500.",
    validTill: "2025-07-31",
  },
  {
    title: "BIRTHDAY25",
    description: "Flat 25% off on birthday cakes. Use once per account.",
    validTill: "2025-08-05",
  },
  {
    title: "FREESHIP",
    description: "Enjoy free delivery on orders above ₹399.",
    validTill: "2025-08-15",
  },
  {
    title: "WELCOME50",
    description: "50% off for new customers on first purchase.",
    validTill: "2025-08-31",
  },
  {
    title: "CHOCOLATELOVER",
    description: "15% off on chocolate cakes for a limited time.",
    validTill: "2025-09-10",
  },
  {
    title: "RAKHI2025",
    description: "Special 20% off for Rakhi orders.",
    validTill: "2025-08-19",
  },
  {
    title: "EXPIREDJUNE",
    description: "Old offer no longer valid.",
    validTill: "2024-06-10",
  },
];

const isExpired = (dateStr) => {
  const today = new Date();
  const offerDate = new Date(dateStr);
  return offerDate < today;
};

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const Offers = () => {
  const [offers, setOffers] = useState(
    [...initialOffers].sort((a, b) => new Date(a.validTill) - new Date(b.validTill))
  );

  const handleDelete = (index) => {
    const updated = [...offers];
    updated.splice(index, 1);
    setOffers(updated);
  };

  return (
    <div className="px-6 py-4">
      <h1 className="text-4xl font-semibold font-[Parastoo] text-[rgb(59,59,79)] mb-6">
        Offers & Coupons
      </h1>

      <div className="grid md:grid-cols-2 gap-4">
        {offers.map((offer, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-xl shadow-md border ${
              isExpired(offer.validTill)
                ? "bg-gray-100 text-gray-400 border-gray-200"
                : "bg-white border-blue-100" // Changed border color
            }`}
          >
            <h3 className="text-lg font-semibold text-blue-600"> {/* Changed text color */}
              {offer.title}
            </h3>
            <p className="mt-1 text-sm text-gray-700"> {/* Changed text color */}
              {offer.description}
            </p>
            <p className="mt-2 text-sm">
              Valid Till: <strong>{formatDate(offer.validTill)}</strong>
            </p>
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => handleDelete(idx)}
                className="text-red-500 text-sm hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offers;
