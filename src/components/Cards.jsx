import React from 'react';
import { Link } from 'react-router-dom';
import { Car, ArrowRight, MapPinIcon } from 'lucide-react';

const Cards = () => {
  return (
    <section className="bg-blue-100">
      <div className="container mx-auto p-4">
        {/* Use grid for responsive layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white rounded-md p-6 shadow-md 
                          transition-transform duration-300 ease-in-out 
                          hover:scale-105 hover:shadow-lg">
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row items-center space-x-4">
                <div className="px-3 py-2 rounded-md bg-blue-100">
                  <Car className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex flex-col">
                  <h1 className="font-bold text-lg">Cars for Sale</h1>
                  <p>6 listings available</p>
                </div>
              </div>
              <Link to="/cars">
                <ArrowRight className="text-blue-600 hover:text-blue-800 transition-colors duration-300" />
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-md p-6 shadow-md 
                          transition-transform duration-300 ease-in-out 
                          hover:scale-105 hover:shadow-lg">
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row items-center space-x-4">
                <div className="px-3 py-2 rounded-md bg-blue-100">
                  <MapPinIcon className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex flex-col">
                  <h1 className="font-bold text-lg">Land & Plots</h1>
                  <p>6 listings available</p>
                </div>
              </div>
              <Link to="/lands">
                <ArrowRight className="text-blue-600 hover:text-blue-800 transition-colors duration-300" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Cards;
