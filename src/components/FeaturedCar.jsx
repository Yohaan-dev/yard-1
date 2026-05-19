import React from 'react';
import { NavLink, Link } from 'react-router-dom';


const FeaturedCar = ({ listing }) => { 
  const {
    title,
    price,
    location,
    image,
    mileage,
    transmission,
    fuelType,
    type,          
  } = listing || {};

  // Format price with commas
  const formattedPrice = Number(price || 0).toLocaleString('en-US');

  // Safety check: Only show if it's a vehicle
  if (type !== 'vehicle') {
    return null;               
  }

  return (
    <div className="relative overflow-hidden rounded-md bg-white shadow-md hover:shadow-lg transition-all duration-300">
      <img
        src={image || '/images/placeholder.jpg'}   // Add fallback image
        className="w-full h-64 object-cover transition-transform duration-500 ease-in-out hover:scale-110"
        alt={title || 'Car'}
      />

      {/* Type badge */}
      <div className="absolute top-3 right-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-medium">
        Featured Car
      </div>

      <div className="flex flex-col sm:flex-row justify-between gap-4 p-4">
        <p className="text-lg font-bold text-gray-800">{title}</p>
        <p className="text-lg font-bold text-blue-600">
          KES {formattedPrice}
        </p>
      </div>

      <div className="flex flex-col space-y-2 px-4 pb-4">
        <p className="text-sm text-gray-600">{location}</p>
        
        {mileage && (
          <p className="text-sm text-gray-600">Mileage: {mileage} km</p>
        )}
        
        {transmission && (
          <p className="text-sm text-gray-600">Transmission: {transmission}</p>
        )}
        
        {fuelType && (
          <p className="text-sm text-gray-600">Fuel Type: {fuelType}</p>
        )}
      </div>

      <div className='flex flex-col items-start px-4 pb-4'>
              <Link
                to={`/listingcar/${listing.id}`}
              className='h-[36px] bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-md text-left text-sm my-4'
              >Read More </Link>
      </div>
    </div>
  );
};

export default FeaturedCar;