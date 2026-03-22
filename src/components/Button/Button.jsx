import React from "react";

const Button = ({ text, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 transition ${className}`}
    >
      {text}
    </button>
  );
};

export default Button;
