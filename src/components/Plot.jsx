import React from 'react';

const FeaturedPlot = ({ listing }) => {
  const {
    title,
    price,
    location,
    image,
    size,
    category,
    type,
  } = listing || {};

  // Format price with commas
  const formattedPrice = Number(price || 0).toLocaleString('en-US');

  // Safety check: Only show if it's a property/plot
  if (type !== 'property') {
    return null;
  }

  return (
    <div className="relative overflow-hidden rounded-md bg-white shadow-md hover:shadow-lg transition-all duration-300">
      <img
        src={image || '/images/placeholder.jpg'}   // Add fallback image
        className="w-full h-64 object-cover transition-transform duration-500 ease-in-out hover:scale-110"
        alt={title || 'Plot'}
      />

      {/* Type badge */}
      <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-medium">
        Featured Plot
      </div>

      <div className="flex flex-row justify-between p-4">
        <p className="text-lg font-bold text-gray-800">{title}</p>
        <p className="text-lg font-bold text-blue-600">
          KES {formattedPrice}
        </p>
      </div>

      <div className="flex flex-col space-y-2 px-4 pb-4 text-sm text-gray-600">
        <p>{location}</p>
        {size && <p>Size: {size}</p>}
        {category && <p>Category: {category}</p>}
      </div>
    </div>
  );
};

export default FeaturedPlot;