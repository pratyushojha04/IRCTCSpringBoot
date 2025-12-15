import React from 'react';
import { Train } from 'lucide-react';

// 1. Accept the 'onOpenSignup' prop here
const Navbar = ({ onOpenSignup }) => {
  return (
    <nav className="bg-[#0b2c4d] text-white px-8 py-4 flex items-center justify-between rounded-2xl m-4 shadow-lg">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="bg-white/10 p-2 rounded-lg">
          <Train className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold tracking-wide">IRCTC</span>
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-8 font-medium">
        <a href="#" className="hover:text-orange-400 transition">Offers</a>
        <a href="#" className="hover:text-orange-400 transition">Help</a>
        
        {/* 2. Add onClick event and style the button to stand out */}
        <button 
          onClick={onOpenSignup}
          className="bg-white text-[#0b2c4d] hover:bg-gray-100 px-5 py-2 rounded font-bold transition shadow-sm"
        >
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;