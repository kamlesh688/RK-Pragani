import React, { useState } from 'react';
import { MapPin, ShoppingCart, Menu, Phone, Search } from 'lucide-react';

interface HeaderProps {
  onSearch?: (searchTerm: string) => void;
  onCategoryClick?: (category: string) => void;
  cartItemCount?: number;
}

const Header: React.FC<HeaderProps> = ({ 
  onSearch, 
  onCategoryClick, 
  cartItemCount = 3 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileSearchFocused, setIsMobileSearchFocused] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  const handleInputChange = (value: string) => {
    setSearchTerm(value);
    // Optional: Real-time search as user types
    // if (onSearch && value.trim()) {
    //   onSearch(value.trim());
    // }
  };

  const handleCategoryClick = (category: string) => {
    if (onCategoryClick) {
      onCategoryClick(category);
    }
  };

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                RK Pragani Super Mart
              </h1>
            </div>
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for groceries, bakery items..."
                value={searchTerm}
                onChange={(e) => handleInputChange(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors"
              />
            </form>
          </div>

          {/* Navigation */}
          <nav className="hidden xl:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-all duration-200 hover:scale-105">Grocery</a>
            <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-all duration-200 hover:scale-105">Bakery</a>
            <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-all duration-200 hover:scale-105">Medical</a>
            <a href="#" className="text-gray-700 hover:text-green-600 font-medium transition-all duration-200 hover:scale-105">Cosmetics</a>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <button className="hidden sm:flex items-center text-gray-700 hover:text-green-600 transition-all duration-200 hover:scale-105 p-2 rounded-lg hover:bg-green-50">
              <MapPin className="h-5 w-5 mr-1" />
              <span className="hidden lg:inline font-medium">Find Store</span>
            </button>
            <button className="hidden sm:flex items-center text-gray-700 hover:text-green-600 transition-all duration-200 hover:scale-105 p-2 rounded-lg hover:bg-green-50">
              <Phone className="h-5 w-5 mr-1" />
              <span className="hidden lg:inline font-medium">Call</span>
            </button>
            <button className="relative p-3 text-gray-700 hover:text-green-600 transition-all duration-200 hover:scale-110 rounded-full hover:bg-green-50">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold shadow-lg animate-pulse">3</span>
            </button>
            <button className="xl:hidden p-2 text-gray-700 hover:text-green-600 transition-colors rounded-lg hover:bg-green-50">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
        
        {/* Mobile Search Bar */}
        <div className="lg:hidden pb-4">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => handleInputChange(e.target.value)}
              onFocus={() => setIsMobileSearchFocused(true)}
              onBlur={() => setIsMobileSearchFocused(false)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-50"
            />
          </form>
        </div>
      </div>
    </header>
  );
};

export default Header;