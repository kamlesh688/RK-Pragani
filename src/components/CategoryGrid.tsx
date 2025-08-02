import React from 'react';
import { ShoppingBasket, Cookie, Heart, Sparkles, Home } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Grocery',
    icon: ShoppingBasket,
    image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fresh fruits, vegetables & essentials'
  },
  {
    id: 2,
    name: 'Bakery & Fresh',
    icon: Cookie,
    image: 'https://images.pexels.com/photos/209196/pexels-photo-209196.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Daily fresh bread, cakes & pastries'
  },
  {
    id: 3,
    name: 'Medical & Health',
    icon: Heart,
    image: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Medicines, supplements & wellness'
  },
  {
    id: 4,
    name: 'Cosmetics',
    icon: Sparkles,
    image: 'https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Beauty products & personal care'
  },
  {
    id: 5,
    name: 'Daily Essentials',
    icon: Home,
    image: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Household items & cleaning supplies'
  }
];

const CategoryGrid: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Shop by Category</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need from your trusted neighborhood mart, now available online
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.id}
                className="group cursor-pointer bg-white rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 border border-gray-100 hover:border-green-200"
              >
                <div className="text-center">
                  <div className="relative mb-4">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-32 sm:h-36 lg:h-40 object-cover rounded-2xl group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl group-hover:from-green-500/20 transition-colors duration-300"></div>
                    <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm p-3 rounded-full shadow-lg group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
                      <IconComponent className="h-5 w-5 text-green-600 group-hover:text-white" />
                    </div>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-3 group-hover:text-green-600 transition-colors duration-300">{category.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{category.description}</p>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="text-center mt-12">
          <button className="inline-flex items-center px-8 py-4 bg-gray-100 hover:bg-green-50 text-gray-700 hover:text-green-600 rounded-full font-semibold transition-all duration-300 hover:scale-105">
            View All Categories
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;