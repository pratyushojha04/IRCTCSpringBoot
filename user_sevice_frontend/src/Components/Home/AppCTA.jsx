import React from 'react';
import { Smartphone } from 'lucide-react';

const AppCTA = () => {
  return (
    <section className="bg-[#0b2c4d] text-white py-20 overflow-hidden">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Get the IRCTC Experience on Your Mobile
            </h2>
            <p className="text-xl text-blue-200">
              Book tickets, check PNR status, get live train updates, and access exclusive offers anytime, anywhere.
            </p>
            
            <div className="flex flex-wrap gap-4">
               {/* Fake App Store Buttons */}
              <button className="bg-white text-[#0b2c4d] flex items-center gap-3 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.64 3.4 1.75-3.02 1.83-2.47 5.6.98 6.96-.67 1.72-1.6 3.41-3.03 4.3zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                <div className="text-left">
                  <div className="text-xs font-normal">Download on the</div>
                  <div className="text-lg">App Store</div>
                </div>
              </button>

              <button className="bg-white text-[#0b2c4d] flex items-center gap-3 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition">
               <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor"><path d="M3.68 1.23L16.45 8.8l-4.4 4.4-9.49-5.19c-.79-.44-.94-1.54-.13-2.25L3.68 1.23zM17.96 9.63l3.76 2.15c1.04.6 1.04 2.08 0 2.68l-3.76 2.15-4.99-5.01 4.99-5.01zM2.55 15.15l9.51-5.21 4.41 4.4-12.8 7.32c-1.3.75-2.87-.23-2.87-1.73V1.47c0 .21.04.4.12.59z"/></svg>
                <div className="text-left">
                  <div className="text-xs font-normal">GET IT ON</div>
                  <div className="text-lg">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Image Mockup */}
          <div className="lg:w-1/2 flex justify-center lg:justify-end relative">
             {/* Decorative Elements */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/20 rounded-full blur-3xl"></div>
             {/* Replace this URL with your actual app screenshot */}
            <img 
              src="https://images.unsplash.com/photo-1512428559087-560fa0db7f59?auto=format&fit=crop&q=80&w=600" 
              alt="IRCTC App Mockup" 
              className="relative z-10 rounded-[3rem] border-8 border-gray-800 shadow-2xl rotate-[-5deg] hover:rotate-0 transition-all duration-500 max-w-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppCTA;