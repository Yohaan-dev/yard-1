import React from 'react'
import {NavLink, Link} from 'react-router-dom';
import {Car} from 'lucide-react';

const Navbar = () => {
  const linkClass = ({ isActive }) => isActive ? 'font-serif text-xl bg-gray-800 text-white tracking-tight rounded-md px-2 py-1' : 'font-serif text-xl text-gray-800 tracking-tight'
  
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <span className="inline-flex items-center justify-center rounded-lg bg-blue-950 px-2 py-1">
            <Car className="h-5 w-5 text-white" />
          </span>
          <span>ErickYard</span>
        </Link>
        <div className='flex items-center space-x-4'>
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/cars" className={linkClass}>Cars</NavLink>
          <NavLink to="/lands" className={linkClass}>Land & Plots</NavLink>
          <NavLink to="/post" className={linkClass}>Post Listing</NavLink>
        </div>
      </div>
    </header>
  )
}

export default Navbar