import React, { useState, useEffect } from 'react';
import { Search, Filter, X, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { categories, subCategories } from '../data/products';

interface SearchFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  category: string;
  setCategory: (category: string) => void;
  subCategory: string;
  setSubCategory: (subCategory: string) => void;
  minPrice: number;
  setMinPrice: (price: number) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  sortBy: 'name' | 'price' | 'rating';
  setSortBy: (sort: 'name' | 'price' | 'rating') => void;
  sortOrder: 'asc' | 'desc';
  setSortOrder: (order: 'asc' | 'desc') => void;
  resultsCount: number;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({
  searchTerm,
  setSearchTerm,
  category,
  setCategory,
  subCategory,
  setSubCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  resultsCount
}) => {
  const [showFilters, setShowFilters] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showSubCategoryDropdown, setShowSubCategoryDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Get subcategories for selected category
  const availableSubCategories = category !== 'All Categories' && subCategories[category] 
    ? subCategories[category] 
    : ['All'];

  // Reset subcategory when category changes
  useEffect(() => {
    if (category === 'All Categories' || !subCategories[category]?.includes(subCategory)) {
      setSubCategory('All');
    }
  }, [category, subCategory, setSubCategory]);

  const clearAllFilters = () => {
    setSearchTerm('');
    setCategory('All Categories');
    setSubCategory('All');
    setMinPrice(0);
    setMaxPrice(1000);
    setSortBy('name');
    setSortOrder('asc');
  };

  const hasActiveFilters = 
    searchTerm !== '' || 
    category !== 'All Categories' || 
    subCategory !== 'All' || 
    minPrice !== 0 || 
    maxPrice !== 1000;

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 mb-8 border border-gray-100">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search for groceries, bakery items, medicines..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors text-lg"
        />
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Filter Toggle and Results Count */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 bg-gray-100 hover:bg-green-50 text-gray-700 hover:text-green-600 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
          >
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
          </button>
          
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 px-4 py-2 rounded-full hover:bg-red-50 transition-colors"
            >
              <X className="h-4 w-4" />
              <span>Clear All</span>
            </button>
          )}
        </div>

        <div className="text-gray-600 font-medium">
          <span className="text-green-600 font-bold">{resultsCount}</span> products found
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <div className="space-y-6 pt-6 border-t border-gray-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category Filter */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
              <button
                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                className="w-full flex items-center justify-between bg-gray-50 hover:bg-gray-100 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
              >
                <span className={category === 'All Categories' ? 'text-gray-500' : 'text-gray-900'}>
                  {category}
                </span>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
              
              {showCategoryDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setCategory(cat);
                        setShowCategoryDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-green-50 transition-colors ${
                        category === cat ? 'bg-green-50 text-green-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sub-Category Filter */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Sub-Category</label>
              <button
                onClick={() => setShowSubCategoryDropdown(!showSubCategoryDropdown)}
                className="w-full flex items-center justify-between bg-gray-50 hover:bg-gray-100 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                disabled={category === 'All Categories'}
              >
                <span className={subCategory === 'All' ? 'text-gray-500' : 'text-gray-900'}>
                  {subCategory}
                </span>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
              
              {showSubCategoryDropdown && category !== 'All Categories' && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
                  {availableSubCategories.map((subCat) => (
                    <button
                      key={subCat}
                      onClick={() => {
                        setSubCategory(subCat);
                        setShowSubCategoryDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-green-50 transition-colors ${
                        subCategory === subCat ? 'bg-green-50 text-green-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      {subCat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range (₹)</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice === 0 ? '' : minPrice}
                  onChange={(e) => setMinPrice(Number(e.target.value) || 0)}
                  className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                  min="0"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice === 1000 ? '' : maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value) || 1000)}
                  className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
                  min="0"
                />
              </div>
            </div>

            {/* Sort Options */}
            <div className="relative">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="w-full flex items-center justify-between bg-gray-50 hover:bg-gray-100 px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
              >
                <span className="text-gray-900 capitalize">
                  {sortBy} ({sortOrder === 'asc' ? 'Low to High' : 'High to Low'})
                </span>
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </button>
              
              {showSortDropdown && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {[
                    { value: 'name', label: 'Name A-Z', order: 'asc' },
                    { value: 'name', label: 'Name Z-A', order: 'desc' },
                    { value: 'price', label: 'Price Low to High', order: 'asc' },
                    { value: 'price', label: 'Price High to Low', order: 'desc' },
                    { value: 'rating', label: 'Rating Low to High', order: 'asc' },
                    { value: 'rating', label: 'Rating High to Low', order: 'desc' },
                  ].map((option) => (
                    <button
                      key={`${option.value}-${option.order}`}
                      onClick={() => {
                        setSortBy(option.value as 'name' | 'price' | 'rating');
                        setSortOrder(option.order as 'asc' | 'desc');
                        setShowSortDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-green-50 transition-colors ${
                        sortBy === option.value && sortOrder === option.order
                          ? 'bg-green-50 text-green-600 font-semibold'
                          : 'text-gray-700'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
          {searchTerm && (
            <span className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              Search: "{searchTerm}"
              <button
                onClick={() => setSearchTerm('')}
                className="ml-2 text-green-600 hover:text-green-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          
          {category !== 'All Categories' && (
            <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {category}
              <button
                onClick={() => setCategory('All Categories')}
                className="ml-2 text-blue-600 hover:text-blue-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          
          {subCategory !== 'All' && (
            <span className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
              {subCategory}
              <button
                onClick={() => setSubCategory('All')}
                className="ml-2 text-purple-600 hover:text-purple-800"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchFilters;
