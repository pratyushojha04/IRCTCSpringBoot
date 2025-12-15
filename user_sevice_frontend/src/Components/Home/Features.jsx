import React from 'react';
import { Zap, ShieldCheck, Clock, CreditCard } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Booking",
    description: "Book your tickets in under 2 minutes with our optimized booking engine and saved passenger details."
  },
  {
    icon: ShieldCheck,
    title: "Secure Transactions",
    description: "Your data and payments are protected with industry-standard encryption and multi-level security."
  },
  {
    icon: Clock,
    title: "Live Train Tracking",
    description: "Real-time GPS tracking of your train's location, expected arrival times, and delay status."
  },
  {
    icon: CreditCard,
    title: "Instant Refunds",
    description: "Hassle-free cancellations with instant refunds credited directly back to your original payment mode."
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0b2c4d] mb-4">
            Why Choose Our IRCTC App?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the most reliable, fast, and secure way to manage your train travel across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <div className="bg-orange-100 w-14 h-14 flex items-center justify-center rounded-xl mb-6">
                <feature.icon className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-[#0b2c4d] mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;