import { useState } from "react";

function ChatBox({ cars, selectedCar, onSelectCar }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      {/* Car selector panel */}
      <div
        className={`
          bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden
          transition-all duration-300 ease-out
          ${
            isOpen
              ? "opacity-100 translate-y-0 max-h-96 visible"
              : "opacity-0 translate-y-4 max-h-0 invisible pointer-events-none"
          }
        `}
      >
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-800">Select a Car</h3>
          <p className="text-sm text-gray-500 mt-0.5">Click to update the display</p>
        </div>
        <div className="p-3 overflow-y-auto max-h-64 flex flex-col gap-2">
          {cars.map((car) => (
            <button
              key={car.id}
              onClick={() => {
                onSelectCar(car);
                setIsOpen(false);
              }}
              className={`
                w-full text-left px-4 py-3 rounded-lg font-medium
                transition-all duration-200
                ${
                  selectedCar?.id === car.id
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }
              `}
            >
              <span className="block truncate">{car.name}</span>
              <span
                className={`block text-sm mt-0.5 ${
                  selectedCar?.id === car.id ? "text-white/90" : "text-gray-500"
                }`}
              >
                {car.price}/{car.priceLabel}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Toggle button - Talk Us */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-200 hover:shadow-xl"
        aria-label={isOpen ? "Close chat" : "Open car selector"}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
        <span className="font-semibold">Talk Us</span>
      </button>
    </div>
  );
}

export default ChatBox;
