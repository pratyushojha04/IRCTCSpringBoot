import React from 'react';
import { ArrowRight } from 'lucide-react';

const routes = [
  { city: "Mumbai to Delhi", price: "₹1,200", image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&q=80" },
  { city: "Bangalore to Chennai", price: "₹450", image: "https://images.unsplash.com/photo-1582510003544-5d1454f324ac?auto=format&fit=crop&q=80" },
  { city: "Delhi to Varanasi", price: "₹980", image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&q=80" },
  { city: "Kolkata to Darjeeling", price: "₹1,500", image: "https://images.unsplash.com/photo-1626621341139-6b27f1a67441?auto=format&fit=crop&q=80" }
];

const PopularRoutes = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-8">
        <div className="flex flex-wrap justify-between items-end mb-12 gap-4">
           <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0b2c4d] mb-4">
              Popular Train Routes
            </h2>
            <p className="text-lg text-gray-600">Discover India's most travelled journeys.</p>
           </div>
           <button className="text-orange-600 font-semibold flex items-center gap-2 hover:underline">
             View all routes <ArrowRight size={20}/>
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {routes.map((route, index) => (
            <div key={index} className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer h-80">
              <img src={route.image} alt={route.city} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{route.city}</h3>
                <p className="font-medium flex items-center gap-2">
                  Starts from <span className="text-orange-400 text-lg font-bold">{route.price}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularRoutes;