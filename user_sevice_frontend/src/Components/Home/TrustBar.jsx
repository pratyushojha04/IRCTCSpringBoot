import React from 'react';
import { Lock, Headphones, ShieldCheck, Wifi } from 'lucide-react';

const TrustBar = () => {
  const items = [
    { icon: Lock, text: "Secure payments" },
    { icon: Headphones, text: "24x7 customer support" },
    { icon: ShieldCheck, text: "Authorized government partner" },
    { icon: Wifi, text: "Live train updates" },
  ];

  return (
    <div className="bg-white border-t border-gray-100 py-6">
      <div className="container mx-auto px-8 flex flex-wrap justify-between items-center gap-4">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 text-[#0b2c4d] font-medium">
            <item.icon size={24} />
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustBar;