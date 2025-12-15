import React from 'react';
import BookingForm from './BookingForm';
import QuickLinks from './QuickLinks';
import TrustBar from './TrustBar';
// Import the new long-form sections
import Features from './Features';
import HowItWorks from './HowItWorks';
import PopularRoutes from './PopularRoutes';
import AppCTA from './AppCTA';

// 1. Import your local video file here
import trainVideo from '../../assets/215257.mp4';

const Home = () => {
  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)]">
      {/* ================== TOP FOLD (Hero) ================== */}
      <div className="relative flex-grow flex items-center bg-gray-900 overflow-hidden min-h-[600px]">
        
        {/* 2. VIDEO BACKGROUND */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src={trainVideo} type="video/mp4" />
        </video>

        {/* 3. Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        {/* Content Container */}
        <div className="container mx-auto px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full py-12">
          
          {/* Left: Booking Form */}
          <div className="flex justify-center lg:justify-start">
            <BookingForm />
          </div>

          {/* Right: Feature List & Quick Links */}
          <div className="hidden lg:flex flex-col items-end text-white space-y-8">
            <ul className="space-y-2 text-right text-lg font-medium drop-shadow-md">
              <li className="flex items-center justify-end gap-2">
                Easy train ticket booking <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              </li>
              <li className="flex items-center justify-end gap-2">
                Check schedules & availability <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              </li>
              <li className="flex items-center justify-end gap-2">
                Travel with confidence <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              </li>
            </ul>
            <QuickLinks />
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <TrustBar />

      {/* ================== NEW LONG-FORM CONTENT ================== */}
      
      {/* 1. Why Choose Us Section */}
      <Features />

      {/* 2. How it Works Section */}
      <HowItWorks />

      {/* 3. Popular Destinations Section */}
      <PopularRoutes />

      {/* 4. Download App Call to Action */}
      <AppCTA />

    </div>
  );
};

export default Home;