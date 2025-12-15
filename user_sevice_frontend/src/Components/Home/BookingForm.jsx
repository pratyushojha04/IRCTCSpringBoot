import React from 'react';
import { MapPin, ArrowRight, Calendar, Armchair } from 'lucide-react';

const BookingForm = () => {
  return (
    <div className="bg-white/95 backdrop-blur rounded-2xl p-6 shadow-2xl w-full max-w-[450px]">
      <h2 className="text-2xl font-bold text-[#0b2c4d] mb-6">
        Book Your Train Tickets
      </h2>

      <div className="space-y-4">
        {/* From Input */}
        <div className="relative">
          <div className="absolute left-4 top-3.5 text-gray-500">
            <MapPin size={20} />
          </div>
          <input
            type="text"
            defaultValue="Mumbai"
            className="w-full pl-12 pr-10 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none font-medium text-gray-700"
          />
          <ArrowRight className="absolute right-4 top-3.5 text-gray-400" size={20} />
        </div>

        {/* To Input */}
        <div className="relative">
          <div className="absolute left-4 top-3.5 text-gray-500">
            <ArrowRight size={20} />
          </div>
          <input
            type="text"
            defaultValue="Delhi"
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none font-medium text-gray-700"
          />
        </div>

        {/* Date Input */}
        <div className="relative">
          <div className="absolute left-4 top-3.5 text-gray-500">
            <Calendar size={20} />
          </div>
          <input
            type="text"
            defaultValue="04/04/2024"
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none font-medium text-gray-700"
          />
        </div>

        {/* Class Dropdown */}
        <div className="relative">
          <div className="absolute left-4 top-3.5 text-gray-500">
            <Armchair size={20} />
          </div>
          <select className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none font-medium text-gray-700 appearance-none bg-white">
            <option>AC 3 Tier</option>
            <option>AC 2 Tier</option>
            <option>Sleeper</option>
          </select>
          <div className="absolute right-4 top-4 w-2 h-2 border-r border-b border-gray-500 rotate-45 pointer-events-none"></div>
        </div>

        {/* Button */}
        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-lg shadow-lg transition active:scale-95">
          Search Trains
        </button>
      </div>
    </div>
  );
};

export default BookingForm;