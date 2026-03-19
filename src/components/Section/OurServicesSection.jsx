import React, { useState } from "react";
import {
  FaTruck,
  FaGlobe,
  FaBoxes,
  FaMoneyBillWave,
  FaBuilding,
  FaUndoAlt,
} from "react-icons/fa";

const OurServicesSection = () => {
  const services = [
    {
      title: "Express & Standard Delivery",
      description:
        "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
      icon: <FaTruck className="text-4xl text-blue-500" />,
    },
    {
      title: "Nationwide Delivery",
      description:
        "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
      icon: <FaGlobe className="text-4xl text-green-500" />,
    },
    {
      title: "Fulfillment Solution",
      description:
        "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
      icon: <FaBoxes className="text-4xl text-yellow-500" />,
    },
    {
      title: "Cash on Home Delivery",
      description:
        "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
      icon: <FaMoneyBillWave className="text-4xl text-red-500" />,
    },
    {
      title: "Corporate Service / Contract In Logistics",
      description:
        "Customized corporate services which includes warehouse and inventory management support.",
      icon: <FaBuilding className="text-4xl text-purple-500" />,
    },
    {
      title: "Parcel Return",
      description:
        "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
      icon: <FaUndoAlt className="text-4xl text-pink-500" />,
    },
  ];
  const [activeIndex, setActiveIndex] = useState(null);
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Wrapper with Rounded Corners */}
        <div className="bg-blue-950 rounded-3xl shadow-xl p-12">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white ">Our Services</h2>
            <p className="text-gray-200 mt-4 max-w-2xl mx-auto">
              Enjoy fast, reliable parcel delivery with real-time tracking and
              zero hassle. From personal packages to business shipments — we
              deliver on time, every time.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer flex items-start gap-4 p-6 rounded-xl transition-all duration-300
                  ${
                    activeIndex === index
                      ? "bg-lime-300 border-2 border-blue-500 shadow-lg"
                      : "bg-gray-50 border border-gray-200 hover:shadow-lg"
                  }`}
              >
                <div className="flex-shrink-0">{service.icon}</div>
                <div className="flex flex-col">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="text-gray-600 mt-2">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurServicesSection;
