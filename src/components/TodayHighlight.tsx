import React from 'react';
import { Clock, Leaf } from 'lucide-react';

const TodayHighlight: React.FC = () => {
  return (
    <section className="py-12 bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 rounded-3xl p-8 lg:p-10 shadow-2xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 right-10 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute bottom-4 left-10 w-24 h-24 bg-white rounded-full"></div>
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
              <div className="bg-white/25 backdrop-blur-sm p-4 rounded-full shadow-lg">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">Today's Special Deal</h3>
                <p className="text-lg text-white/95 font-medium">Save 10% on Fresh Vegetables - Today Only!</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center text-white/95 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock className="h-5 w-5 mr-2" />
                <span className="font-medium">Ends at midnight</span>
              </div>
              <button className="bg-white text-orange-600 hover:text-orange-700 px-8 py-3 rounded-full font-bold hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Shop Vegetables
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TodayHighlight;