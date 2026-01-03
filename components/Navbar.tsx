
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-red-900 serif">My Home</span>
            <span className="hidden sm:inline text-xs tracking-widest uppercase text-stone-500 font-semibold border-l border-stone-300 pl-3">
              Kolkata to the World
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-stone-600">
            <a href="#about" className="hover:text-red-800 transition-colors">Our Story</a>
            <a href="#menu" className="hover:text-red-800 transition-colors">The Food</a>
            <a href="#partnership" className="hover:text-red-800 transition-colors">Partner With Us</a>
            <a href="#join" className="hover:text-red-800 transition-colors">Chef Network</a>
          </div>
          <a 
            href="#partnership" 
            className="bg-red-900 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-red-800 transition-all shadow-lg shadow-red-900/20"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
