import React from 'react';
import { Link } from 'react-router-dom';
import { Car } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-blue-100 py-8">
      <div className="container mx-auto px-4">
        {/* Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Logo + About */}
          <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
              <span className="px-2 py-1 rounded-md bg-blue-600">
                <Car className="h-5 w-5 text-white" />
              </span>
              <span>TireYard & Lands Properties.</span>
            </div>
            <p className="text-gray-500 text-balance">
              Your trusted marketplace for cars and land <br /> in Kenya. Buy and sell with confidence.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-2">
            <h3 className="font-bold text-lg">Quick Links</h3>
            <Link to="/cars" className="text-gray-500 hover:text-gray-700">Browse Cars</Link>
            <Link to="/lands" className="text-gray-500 hover:text-gray-700">Browse Land & Plots</Link>
            <Link to="/post" className="text-gray-500 hover:text-gray-700">Post a Listing</Link>
          </div>

          {/* Contact */}
          <div className="flex flex-col space-y-2">
            <h3 className="font-bold text-lg">Contact</h3>
            <Link to="/" className="text-gray-500 hover:text-gray-700">info@TireYard&Lands Properties.co.ke</Link>
            <p className="text-gray-500 hover:text-gray-700">+254743955900</p>
            <p className="text-gray-500 hover:text-gray-700">Nairobi, Kenya</p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
