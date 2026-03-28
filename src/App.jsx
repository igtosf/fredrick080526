import { useState } from "react";
import CarCard from "./components/CarCard";
import ChatBox from "./components/ChatBox";
import { cars } from "./data/cars";
import "./App.css";

function App() {
  const [selectedCar, setSelectedCar] = useState(cars[0]);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header - solid blue bar, nav on far right */}
      <header className="bg-blue-600 shadow-md">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-end gap-2">
          {["Home", "Booking History", "Talk Us", "About This System"].map((label) => (
            <button
              key={label}
              className="px-4 py-2 rounded-md bg-white text-blue-600 font-medium hover:bg-blue-50 transition-colors"
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto p-10">
        {/* Main title - centered */}
        <section className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black">Car Booking System</h1>
          <p className="text-gray-500 mt-1">Choose a car and book your ride.</p>
        </section>

        {/* Featured car display (updates when selecting from chatbox or grid) */}
        <section className="mb-8">
          <CarCard car={selectedCar} isMainDisplay animate />
        </section>

        {/* Car grid - 4 columns on desktop */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars.map((car) => (
            <button
              key={car.id}
              type="button"
              onClick={() => setSelectedCar(car)}
              className={`text-left rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transition-transform hover:scale-105 ${
                selectedCar.id === car.id ? "ring-2 ring-blue-600 ring-offset-2" : ""
              }`}
            >
              <CarCard car={car} animate={selectedCar.id === car.id} />
            </button>
          ))}
        </section>
      </main>

      {/* Chatbox - fixed bottom right */}
      <ChatBox cars={cars} selectedCar={selectedCar} onSelectCar={setSelectedCar} />
    </div>
  );
}

export default App;
