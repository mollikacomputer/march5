import React, { useState } from "react";
import MerchantImg from "../../assets/location-merchant.png";

const CustomerSatisfaction = () => {
  const [activeButton, setActiveButton] = useState(null);
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto rounded-2xl bg-[url('assets/be-a-merchant-bg.png')] bg-no-repeat bg-emerald-950 p-16  flex flex-col md:flex-row items-center gap-12">
        {/* Left Side */}
        <div className="flex-1 flex flex-col gap-6">
          <h2 className="text-4xl font-bold text-white">
            Grow Your Business with Our Services
          </h2>
          <p className="text-white text-lg">
            Join thousands of merchants who trust us for fast, reliable, and
            secure delivery. Expand your reach and delight your customers with
            hassle-free shipping.
          </p>

          <div className="flex gap-4">
            <button
              onClick={() => setActiveButton(1)}
              className={`px-6 py-3 rounded-full border-2 transition-colors text-black duration-300
                ${activeButton === 1 ? "bg-blue-500 border-blue-500 text-white" : "border-blue-500 text-blue-500 hover:bg-blue-50"}`}
            >
              Become A Merchant
            </button>
            <button
              onClick={() => setActiveButton(2)}
              className={`px-6 py-3 rounded-full border-2 transition-colors duration-300
                ${activeButton === 2 ? "bg-green-500 border-green-500 text-white" : "border-green-500 text-green-500 hover:bg-green-50"}`}
            >
              Earn with Profast Courier
            </button>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex-1">
          <img
            src={MerchantImg}
            alt="Merchant"
            className="w-full h-auto rounded-xl shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default CustomerSatisfaction;
