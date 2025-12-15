import React from 'react';
import { FileText, Train, Tag } from 'lucide-react';

const QuickLinks = () => {
  return (
    <div className="flex flex-wrap gap-4 mt-8 justify-end">
      {/* PNR Status */}
      <button className="flex items-center gap-3 bg-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition text-[#0b2c4d]">
        <FileText size={24} />
        <span className="font-bold">PNR Status</span>
      </button>

      {/* Running Status */}
      <button className="flex items-center gap-3 bg-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition text-[#0b2c4d]">
        <Train size={24} />
        <div className="text-left leading-tight">
          <span className="font-bold block">Train</span>
          <span className="text-sm font-normal">Running Status</span>
        </div>
      </button>

      {/* Get Offers */}
      <button className="flex items-center gap-3 bg-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition text-[#0b2c4d]">
        <Tag size={24} />
        <span className="font-bold">Get Offers</span>
      </button>
    </div>
  );
};

export default QuickLinks;