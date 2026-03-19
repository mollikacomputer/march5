import React from "react";
import LiveTrackingImg from "../../assets/live-tracking.png";
import SafeDeliveryImg from "../../assets/safe-delivery.png";
import CallCenterImg from "../../assets/safe-delivery.png";
const FeatureSection = () => {
  const features = [
    {
      title: "Live Parcel Tracking",
      description:
        "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
      image: LiveTrackingImg,
    },
    {
      title: "100% Safe Delivery",
      description:
        "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
      image: SafeDeliveryImg,
    },
    {
      title: "24/7 Call Center Support",
      description:
        "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
      image: CallCenterImg,
    },
  ];
  return (
    <section className="py-16 bg-gray-200">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        {features.map((feature, index) => (
          <React.Fragment key={index}>
            {/* Feature Row */}
            <div className="flex flex-col md:flex-row items-center gap-8 bg-white rounded-xl p-6">
              {/* Image on the left */}
              <div className="flex-shrink-0">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="h-40 w-auto object-contain"
                />
              </div>
              <div className="divider divide-dashed divider-horizontal"></div>
              {/* Title + Description on the right */}
              <div className="flex flex-col max-w-auto pl-4">
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default FeatureSection;
