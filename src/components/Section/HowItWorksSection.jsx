import React from "react";
import {
  FaTruck,
  FaMoneyBillWave,
  FaWarehouse,
  FaBuilding,
} from "react-icons/fa";
const HowItWorksSection = () => {
  const cards = [
    {
      title: "Booking Pick & Drop",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
      icon: <FaTruck className="text-4xl text-blue-500" />,
    },
    {
      title: "Cash On Delivery",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
      icon: <FaMoneyBillWave className="text-4xl text-green-500" />,
    },
    {
      title: "Delivery Hub",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
      icon: <FaWarehouse className="text-4xl text-yellow-500" />,
    },
    {
      title: "Booking SME & Corporate",
      description:
        "From personal packages to business shipments — we deliver on time, every time.",
      icon: <FaBuilding className="text-4xl text-purple-500" />,
    },
  ];
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-left mb-12">How it Works</h2>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <div
              key={index}
              className="card shadow-lg border border-gray-200 rounded-xl p-6 flex items-start gap-4 hover:shadow-xl transition-shadow duration-300 bg-white"
            >
              <div className="flex-shrink-0">{card.icon}</div>
              <div className="flex flex-col">
                <h3 className="text-xl font-semibold">{card.title}</h3>
                <p className="text-gray-600 mt-2">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
