import FAQItem from "../faqItem/FaqItem";

const FAQSection = ({ title, description, faqs }) => {
  return (
    <section className="py-16 bg-base-100">
      <div className="max-w-6xl mx-auto px-4">
        {/* Main Title */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">{title}</h2>
          <p className="mt-3 text-gray-500">{description}</p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              title={faq.title}
              description={faq.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
