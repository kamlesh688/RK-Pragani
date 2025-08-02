import React from 'react';
import { Search, CreditCard, Truck } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: Search,
    title: 'Pick Your Items',
    description: 'Browse through our fresh collection and add items to your cart'
  },
  {
    id: 2,
    icon: CreditCard,
    title: 'Checkout & Pay',
    description: 'Secure payment with multiple options - cards, UPI, or cash on delivery'
  },
  {
    id: 3,
    icon: Truck,
    title: 'Delivered to Your Door',
    description: 'Fast delivery within 2 hours or pickup in just 30 minutes'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Shopping made simple - just three easy steps to get fresh groceries delivered to your doorstep
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={step.id} className="relative text-center group">
                <div className="flex justify-center mb-8">
                  <div className="relative bg-gradient-to-br from-green-100 to-emerald-100 p-8 rounded-full shadow-lg group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110">
                    <IconComponent className="h-10 w-10 text-green-600 group-hover:text-green-700 transition-colors duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">{step.title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-sm mx-auto">{step.description}</p>
                
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-1 bg-gradient-to-r from-green-200 to-emerald-200 transform translate-x-8 rounded-full">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  </div>
                )}
                
                {/* Step number */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-lg font-bold w-12 h-12 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:scale-125 transition-all duration-300">
                  {step.id}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;