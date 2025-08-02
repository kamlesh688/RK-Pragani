import React from 'react';

const HeroBanner: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 overflow-hidden min-h-[500px] lg:min-h-[600px] flex items-center">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-green-400 rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-blue-400 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-yellow-400 rounded-full"></div>
        <div className="absolute bottom-32 right-1/3 w-24 h-24 bg-pink-400 rounded-full"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium mb-4">
              🎉 Same-day delivery available
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Order Fresh Bakery for
              <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent block">Same-Day Delivery!</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Fresh bread, cakes, and pastries baked daily by our local bakers. Order before 2 PM for same-day delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl">
                Shop Now
              </button>
              <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105">
                View Menu
              </button>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-gray-600">
              <div className="flex items-center">
                <span className="text-green-500 mr-2">⭐</span>
                Same-day delivery
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-2">🥖</span>
                Fresh guarantee
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-2">⏰</span>
                30-min pickup
              </div>
            </div>
          </div>
          <div className="relative order-first lg:order-last">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-400 rounded-3xl transform rotate-6 opacity-20"></div>
            <img
              src="https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Fresh bakery items"
              className="relative w-full h-80 sm:h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl transform transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-6 py-3 rounded-2xl font-bold shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="text-lg">Save 15%</div>
              <div className="text-sm opacity-80">Today Only!</div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <div className="flex items-center text-sm font-medium text-gray-700">
                <span className="text-green-500 mr-1">●</span>
                Fresh Daily
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;