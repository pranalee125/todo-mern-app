import React from "react";

const filters = ["all", "pending", "completed"];

function FilterButtons({ filter, setFilter }) {
  return (
    <div className="flex justify-center mb-6 space-x-2">
      {filters.map((type) => {
        return (
          <button
            key={type} // ✅ Add key prop
            className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
              filter === type
                ? "text-green-400"
                : "text-gray-400 hover:text-white"
            }`}
            onClick={() => setFilter(type)} // ✅ Add click handler
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}{" "}
            {/* ✅ Fixed: + not = */}
          </button>
        );
      })}
    </div>
  );
}

export default FilterButtons;
