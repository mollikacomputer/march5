import { FaChevronDown } from "react-icons/fa";

const FAQItem = ({ title, description }) => {
  return (
    <div className="collapse collapse-arrow bg-base-200">
      <input type="checkbox" />

      <div className="collapse-title text-lg font-semibold flex items-center gap-2">
        <FaChevronDown className="text-primary" />
        {title}
      </div>

      <div className="collapse-content text-gray-600">
        <p>{description}</p>
      </div>
    </div>
  );
};

export default FAQItem;
