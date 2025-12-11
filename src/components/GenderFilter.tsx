import React from "react";

type Gender = "male" | "female" | null;

interface GenderFilterProps {
  value: Gender;
  onChange: (gender: Gender) => void;
}

const GenderFilter: React.FC<GenderFilterProps> = ({ value, onChange }) => {
  return (
    <div className="flex justify-center gap-4 ">
      <button
        onClick={() => onChange(null)}
        className={`px-8 py-3 rounded-full font-medium transition-all ${
          value === null
            ? "bg-green-600 text-white shadow-lg"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        All
      </button>
      <button
        onClick={() => onChange("male")}
        className={`px-8 py-3 rounded-full font-medium transition-all ${
          value === "male"
            ? "bg-green-600 text-white shadow-lg"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        Male
      </button>
      <button
        onClick={() => onChange("female")}
        className={`px-8 py-3 rounded-full font-medium transition-all ${
          value === "female"
            ? "bg-green-600 text-white shadow-lg"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        Female
      </button>
    </div>
  );
};

export default GenderFilter;