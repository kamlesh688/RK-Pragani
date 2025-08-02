import React from 'react';
import { MapPin, Clock, Navigation } from 'lucide-react';

const stores = [
  {
    id: 1,
    name: 'RK Super Mart - Main Branch',
    address: 'Main Market, Sector 14, Gurgaon',
    distance: '2.3 km',
    timing: '7 AM - 10 PM',
    phone: '+91 98765 43210',
    pickup: true
  },
  {
    id: 2,
    name: 'RK Super Mart - City Center',
    address: 'City Center Mall, Sector 12, Gurgaon',
    distance: '3.8 km',
    timing: '8 AM - 11 PM', 
    phone: '+91 98765 43211',
    pickup: true
  },
  {
    id: 3,
    name: 'RK Super Mart - DLF Phase 2',
    address: 'DLF Phase 2, Near Metro Station',
    distance: '5.1 km',
    timing: '7 AM - 9 PM',
    phone: '+91 98765 43212',
    pickup: true
  }
];

const StoreLocator: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Find Nearest Store</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Order online and pick up in just 30 minutes, or get same-day delivery to your doorstep
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Map placeholder */}
          <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
            <div className="relative h-80 lg:h-96 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Interactive Map</h3>
                <p className="text-gray-600 font-medium">Find the closest RK Super Mart to you</p>
              </div>
              
              {/* Simulated map pins */}
              <div className="absolute top-16 left-20 bg-red-500 text-white p-2 rounded-full shadow-lg animate-bounce">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="absolute bottom-20 right-16 bg-red-500 text-white p-2 rounded-full shadow-lg animate-bounce" style={{animationDelay: '0.5s'}}>
                <MapPin className="h-4 w-4" />
              </div>
              <div className="absolute top-1/2 right-1/4 bg-red-500 text-white p-2 rounded-full shadow-lg animate-bounce" style={{animationDelay: '1s'}}>
                <MapPin className="h-4 w-4" />
              </div>
            </div>
            
            <div className="p-6 bg-white">
              <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3">
                <Navigation className="h-5 w-5" />
                <span>Find My Location</span>
              </button>
            </div>
          </div>

          {/* Store list */}
          <div className="space-y-6">
            {stores.map((store) => (
              <div key={store.id} className="bg-white rounded-3xl p-6 lg:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-green-200 group">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <div className="flex-1">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-3 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <MapPin className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
                          {store.name}
                        </h3>
                        <p className="text-gray-600 mb-3 leading-relaxed">{store.address}</p>
                        
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center text-green-600">
                            <Navigation className="h-4 w-4 mr-1" />
                            <span className="font-medium">{store.distance} away</span>
                          </div>
                          <div className="flex items-center text-blue-600">
                            <Clock className="h-4 w-4 mr-1" />
                            <span className="font-medium">{store.timing}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-3 sm:ml-6">
                    {store.pickup && (
                      <div className="bg-gradient-to-r from-yellow-100 to-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-bold text-center border border-orange-200">
                        ⚡ 30-min Pickup
                      </div>
                    )}
                    <button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-center">
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick pickup highlight */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <Clock className="h-6 w-6 mr-3" />
            Order Online & Pick Up in Just 30 Minutes!
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreLocator;
