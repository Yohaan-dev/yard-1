import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Car, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? 'font-serif text-xl bg-blue-950 text-white tracking-tight rounded-md px-2 py-1 transition duration-300'
      : 'font-serif text-xl text-gray-800 tracking-tight transition duration-300';

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/cars', label: 'Cars' },
    { to: '/lands', label: 'Land & Plots' },
    { to: '/post', label: 'Post Listing' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 mb-10 py-3 rounded-md shadow-md bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
  <div className="max-w-5xl mx-auto flex items-center justify-between">
    
    {/* Logo */}
    <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
      <span className="inline-flex items-center justify-center rounded-lg bg-blue-950 px-2 py-1">
        <Car className="h-5 w-5 text-white" />
      </span>
      <span className="text-md">TireYard & Lands Properties.</span>
    </Link>

    {/* Mobile Menu Toggle */}
    <button
      onClick={() => setOpen(prev => !prev)}
      className="md:hidden"
      aria-label="Toggle navigation menu"
    >
      {open ? <X size={25} /> : <Menu size={25} />}
    </button>

    {/* Desktop Links */}
    <nav className="hidden md:flex gap-6 items-center">
      {navLinks.map(link => (
        <NavLink key={link.to} to={link.to} className={linkClass}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  </div>

  {/* Mobile Links */}
  <nav className={`flex flex-col gap-6 items-center my-4 md:hidden transition-all duration-300 overflow-hidden ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
  {navLinks.map(link => (
    <NavLink
      key={link.to}
      to={link.to}
      className={linkClass}
      onClick={() => setOpen(false)}
    >
      {link.label}
    </NavLink>
  ))}
</nav>
</header>

  );
};

export default Navbar;
