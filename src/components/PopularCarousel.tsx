import React from 'react';
import { Plus, Star } from 'lucide-react';
import { getFeaturedProducts } from '../data/products';

const PopularCarousel: React.FC = () => {
  const popularItems = getFeaturedProducts(6);
  
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Popular Right Now</h2>
          <p className="text-xl text-gray-600">Most loved items by our customers</p>
        </div>
        
        <div className="flex overflow-x-auto pb-6 space-x-6 lg:space-x-8 scrollbar-hide">
          {popularItems.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-72 lg:w-80 bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 group cursor-pointer transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-green-200"
            >
              <div className="relative mb-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 lg:h-52 object-cover rounded-2xl group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm px-3 py-1 rounded-full font-bold shadow-lg">
                    {item.badge}
                  </span>
                </div>
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm p-2 rounded-full shadow-lg">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm ml-1 font-bold text-gray-700">{item.rating}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">{item.name}</h3>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">{item.price}</span>
                  <button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white p-3 rounded-full transition-all duration-300 group-hover:scale-125 transform shadow-lg hover:shadow-xl">
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <button className="inline-flex items-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
            View All Products
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularCarousel;