import React from 'react';
import { Search, UserCheck, Ticket } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: "1. Search Trains",
    description: "Enter your origin, destination, and travel date to find available trains."
  },
  {
    icon: UserCheck,
    title: "2. Select & Add Passengers",
    description: "Choose your preferred class and choose saved passengers in one tap."
  },
  {
    icon: Ticket,
    title: "3. Pay & Travel",
    description: "Securely pay and get your e-ticket instantly via SMS and Email."
  }
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0b2c4d] mb-4">
            Book Your Journey in 3 Easy Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Hidden on mobile) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>

          {steps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center">
              <div className="bg-[#0b2c4d] w-20 h-20 flex items-center justify-center rounded-full shadow-lg mb-6 border-4 border-white">
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#0b2c4d] mb-3">{step.title}</h3>
              <p className="text-gray-600 max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;