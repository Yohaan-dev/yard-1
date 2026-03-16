import React from 'react';

const Plot = ({ land }) => {
  return (
    <div
      className="overflow-hidden rounded-md bg-white shadow-md 
                 transition-transform duration-300 ease-in-out 
                 hover:scale-105 hover:shadow-lg hover:bg-blue-50"
    >
      <img
        src={land.image}
        alt={land.title}
        className="w-full h-64 object-cover"
      />
      <div className="flex flex-row justify-between p-4">
        <p className="text-md font-bold">{land.title}</p>
        <p className="text-md font-bold text-blue-500">KES {land.price}</p>
      </div>
      <div className="flex flex-col space-y-2 p-4">
        <p className="text-sm text-gray-600">{land.location}</p>
        <p className="text-sm text-gray-600">Size: {land.size}</p>
        <p className="text-sm text-gray-600">Category: {land.category}</p>
      </div>
    </div>
  );
};

export default Plot;
