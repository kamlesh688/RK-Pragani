import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingBag, AlertCircle } from 'lucide-react';
import SearchFilters from './SearchFilters';
import ProductCard from './ProductCard';
import { searchProducts, Product } from '../data/products';

interface SearchPageProps {
  initialSearchTerm?: string;
  initialCategory?: string;
}

const SearchPage: React.FC<SearchPageProps> = ({
  initialSearchTerm = '',
  initialCategory = 'All Categories'
}) => {
  // Search and filter state
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [category, setCategory] = useState(initialCategory);
  const [subCategory, setSubCategory] = useState('All');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [cart, setCart] = useState<Product[]>([]);

  // Search results using the filter method
  const searchResults = useMemo(() => {
    setIsLoading(true);
    
    // Simulate loading delay for better UX
    const timer = setTimeout(() => setIsLoading(false), 300);
    
    const results = searchProducts(
      searchTerm,
      category,
      subCategory,
      minPrice,
      maxPrice,
      sortBy,
      sortOrder
    );

    return results;
  }, [searchTerm, category, subCategory, minPrice, maxPrice, sortBy, sortOrder]);

  // Handle add to cart
  const handleAddToCart = (product: Product) => {
    setCart(prev => [...prev, product]);
    // You could show a toast notification here
    console.log('Added to cart:', product.name);
  };

  // Handle toggle favorite
  const handleToggleFavorite = (product: Product) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(product.id)) {
        newFavorites.delete(product.id);
      } else {
        newFavorites.add(product.id);
      }
      return newFavorites;
    });
  };

  // Handle URL search params (for bookmarking/sharing)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlSearchTerm = params.get('search');
    const urlCategory = params.get('category');
    
    if (urlSearchTerm) setSearchTerm(urlSearchTerm);
    if (urlCategory) setCategory(urlCategory);
  }, []);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (category !== 'All Categories') params.set('category', category);
    
    const newUrl = params.toString() 
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;
    
    window.history.replaceState({}, '', newUrl);
  }, [searchTerm, category]);

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Search Products
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Find exactly what you need from our wide selection of fresh groceries, bakery items, and daily essentials
          </p>
        </div>

        {/* Search Filters */}
        <SearchFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          category={category}
          setCategory={setCategory}
          subCategory={subCategory}
          setSubCategory={setSubCategory}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          sortBy={sortBy}
          setSortBy={setSortBy}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          resultsCount={searchResults.length}
        />

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-200 border-t-green-600"></div>
            <span className="ml-4 text-lg text-gray-600">Searching products...</span>
          </div>
        )}

        {/* Search Results */}
        {!isLoading && (
          <>
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <div className="flex items-center space-x-3 mb-4 sm:mb-0">
                <ShoppingBag className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-900">
                  Search Results
                </h2>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className="text-gray-600">
                  Showing <span className="font-bold text-green-600">{searchResults.length}</span> products
                </span>
                {cart.length > 0 && (
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {cart.length} in cart
                  </span>
                )}
              </div>
            </div>

            {/* Products Grid */}
            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {searchResults.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onToggleFavorite={handleToggleFavorite}
                    isFavorite={favorites.has(product.id)}
                  />
                ))}
              </div>
            ) : (
              /* No Results */
              <div className="text-center py-16">
                <div className="bg-white rounded-3xl shadow-xl p-12 max-w-2xl mx-auto border border-gray-100">
                  <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    No products found
                  </h3>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    We couldn't find any products matching your search criteria. 
                    Try adjusting your filters or search terms.
                  </p>
                  
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-900">Suggestions:</h4>
                    <ul className="text-gray-600 space-y-2">
                      <li>• Check your spelling</li>
                      <li>• Try more general keywords</li>
                      <li>• Remove some filters</li>
                      <li>• Browse by category instead</li>
                    </ul>
                  </div>
                  
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setCategory('All Categories');
                      setSubCategory('All');
                      setMinPrice(0);
                      setMaxPrice(1000);
                    }}
                    className="mt-8 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Popular Searches */}
        {searchTerm === '' && (
          <div className="mt-16 bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Popular Searches
            </h3>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {[
                'Fresh Bread', 'Organic Vegetables', 'Milk', 'Vitamins', 
                'Face Wash', 'Cleaning Supplies', 'Honey', 'Green Tea'
              ].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchTerm(term)}
                  className="bg-gray-100 hover:bg-green-50 text-gray-700 hover:text-green-600 px-4 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105"
                >
                  {term}
                </button>
              ))}
            </div>
            
            <div className="text-center">
              <p className="text-gray-600 mb-4">Or browse by category:</p>
              <div className="flex flex-wrap justify-center gap-3">
                {['Grocery', 'Bakery & Fresh', 'Medical & Health', 'Cosmetics', 'Daily Essentials'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className="bg-gradient-to-r from-green-100 to-emerald-100 hover:from-green-200 hover:to-emerald-200 text-green-700 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
