function CarCard({ car, isMainDisplay = false, animate = true }) {
  if (!car) return null;

  const { name, category, price, priceLabel, image } = car;

  return (
    <div
      className={`
        bg-white rounded-lg shadow-md overflow-hidden
        transition-all duration-300 ease-out
        ${isMainDisplay ? "max-w-4xl mx-auto" : ""}
        ${animate ? "animate-fade-in" : ""}
      `}
    >
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className={`
            w-full object-cover
            ${isMainDisplay ? "h-56 md:h-72" : "h-44 md:h-48"}
            transition-transform duration-300 hover:scale-105
          `}
          loading="lazy"
          onError={(e) => {
            e.target.src = "/images/car-booking-reference.png";
          }}
        />
      </div>
      <div className="p-5">
        <h3
          className={`font-bold text-black ${
            isMainDisplay ? "text-2xl md:text-3xl" : "text-lg"
          }`}
        >
          {name}
        </h3>
        {category && (
          <p className="text-gray-500 text-sm mt-1">{category}</p>
        )}
        <p className="mt-3 font-bold text-blue-600 text-lg">
          {price}
          {priceLabel && (
            <span className="font-normal text-gray-600">/{priceLabel}</span>
          )}
        </p>
      </div>
    </div>
  );
}

export default CarCard;
