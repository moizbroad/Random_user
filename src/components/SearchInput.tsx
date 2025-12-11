// src/components/SearchInput.tsx
import React from "react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full max-w-lg px-6 py-4 text-lg rounded-full border border-gray-300 
                 focus:outline-none focus:ring-4 focus:ring-green-300 
                 shadow-lg transition-all duration-200"
    />
  );
};

export default SearchInput;