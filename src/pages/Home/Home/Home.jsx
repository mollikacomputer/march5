import React from "react";
import Banner from "../../../components/Banner/Banner";
import HowItWorksSection from "../../../components/Section/HowItWorksSection";
import OurServicesSection from "../../../components/Section/OurServicesSection";
import TrustedCompanySection from "../../../components/Section/TrustedCompanySection";
import FeatureSection from "../../../components/Section/FeatureSection";
import CustomerSatisfaction from "../../../components/Section/CustomerSatisfaction";
import TestMonials from "../../../components/Section/TestMonials/TestMonials";
import FAQSection from "../../../components/Section/FAQSection";
import { faqData } from "../../../data/faqData";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <HowItWorksSection></HowItWorksSection>
      <OurServicesSection></OurServicesSection>
      <TrustedCompanySection></TrustedCompanySection>
      <FeatureSection></FeatureSection>
      <CustomerSatisfaction></CustomerSatisfaction>
      <TestMonials></TestMonials>
      <FAQSection
        title="Frequently Asked Question (FAQ)"
        description="Enhance posture, mobility, and well-being effortlessly with Posture Pro. Achieve proper alignment, reduce pain, and strengthen your body with ease!"
        faqs={faqData}
      />
      <br></br>
      <br></br>
    </div>
  );
};

export default Home;
