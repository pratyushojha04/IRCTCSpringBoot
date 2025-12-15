import React from 'react';
import { Train, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16">
      <div className="container mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Column 1: Logo & About */}
        <div className="space-y-4">
           <div className="flex items-center gap-2 text-white mb-4">
             <Train className="w-8 h-8" />
             <span className="text-2xl font-bold tracking-wide">IRCTC</span>
           </div>
           <p className="text-sm">
             The official ticketing partner of Indian Railways. Simplifying train travel for millions across the nation.
           </p>
        </div>

         {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-orange-400 transition">Trains</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Holidays</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">E-Catering</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Gift Vouchers</a></li>
          </ul>
        </div>

         {/* Column 3: Support */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Support</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-orange-400 transition">Help & FAQs</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Contact Us</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Cancellations</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Refund Rules</a></li>
          </ul>
        </div>

         {/* Column 4: Social & Newsletter */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6">Connect With Us</h4>
          <div className="flex gap-4 mb-6">
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 hover:text-white transition"><Facebook size={20}/></a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 hover:text-white transition"><Twitter size={20}/></a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 hover:text-white transition"><Instagram size={20}/></a>
            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 hover:text-white transition"><Youtube size={20}/></a>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="container mx-auto px-8 mt-12 pt-8 border-t border-gray-800 text-sm text-center md:text-left flex flex-col md:flex-row justify-between items-center">
        <p>© 2024 IRCTC. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Privacy</a>
          <a href="#" className="hover:text-white">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;