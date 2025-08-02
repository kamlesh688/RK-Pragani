import React from 'react';
import { RotateCcw, ShoppingCart } from 'lucide-react';

const lastOrderItems = [
  { id: 1, name: 'White Bread', quantity: 2, price: '₹90' },
  { id: 2, name: 'Fresh Milk', quantity: 1, price: '₹55' },
  { id: 3, name: 'Bananas', quantity: '1kg', price: '₹60' }
];

const QuickReorder: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl p-8 lg:p-12 shadow-2xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-8 right-16 w-40 h-40 bg-white rounded-full"></div>
            <div className="absolute bottom-8 left-16 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full"></div>
          </div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between mb-8 gap-6">
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full shadow-lg">
                <RotateCcw className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-2">Your Last Order</h3>
                <p className="text-lg text-white/90 font-medium">Ordered 3 days ago • ₹205 total</p>
              </div>
            </div>
            <button className="bg-white text-blue-600 hover:text-blue-700 px-8 py-4 rounded-full font-bold flex items-center space-x-3 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover:bg-gray-50">
              <ShoppingCart className="h-4 w-4" />
              <span>Reorder All</span>
            </button>
          </div>
          
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {lastOrderItems.map((item) => (
              <div key={item.id} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 mb-1">{item.name}</h4>
                    <p className="text-sm text-gray-600 font-medium">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-xl text-blue-600">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickReorder;