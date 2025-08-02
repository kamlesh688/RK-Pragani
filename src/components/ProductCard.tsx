import React from 'react';
import { Plus, Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onToggleFavorite?: (product: Product) => void;
  isFavorite?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false
}) => {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const handleToggleFavorite = () => {
    if (onToggleFavorite) {
      onToggleFavorite(product);
    }
  };

  const discountedPrice = product.discount 
    ? product.numericPrice - (product.numericPrice * product.discount / 100)
    : null;

  return (
    <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 cursor-pointer transform hover:-translate-y-2 hover:scale-105 border border-gray-100 hover:border-green-200 relative">
      {/* Favorite Button */}
      <button
        onClick={handleToggleFavorite}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      >
        <Heart 
          className={`h-4 w-4 transition-colors duration-300 ${
            isFavorite 
              ? 'text-red-500 fill-current' 
              : 'text-gray-400 hover:text-red-500'
          }`} 
        />
      </button>

      {/* Product Image */}
      <div className="relative mb-6">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 lg:h-52 object-cover rounded-2xl group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span className={`text-white text-sm px-3 py-1 rounded-full font-bold shadow-lg ${
              product.badge === 'Bestseller' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
              product.badge === 'Fresh' ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
              product.badge === 'New' ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
              product.badge === 'Daily' ? 'bg-gradient-to-r from-orange-500 to-red-500' :
              product.badge === 'Organic' ? 'bg-gradient-to-r from-green-600 to-lime-600' :
              product.badge === 'Premium' ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
              product.badge === 'Natural' ? 'bg-gradient-to-r from-emerald-500 to-green-500' :
              'bg-gradient-to-r from-gray-500 to-gray-600'
            }`}>
              {product.badge}
            </span>
          </div>
        )}

        {/* Discount Badge */}
        {product.discount && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg">
            -{product.discount}%
          </div>
        )}

        {/* Rating */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm p-2 rounded-full shadow-lg">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm ml-1 font-bold text-gray-700">{product.rating}</span>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex-1">
        {/* Category */}
        <div className="mb-2">
          <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
            {product.category}
          </span>
          {product.subCategory && (
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full ml-2">
              {product.subCategory}
            </span>
          )}
        </div>

        {/* Product Name */}
        <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-green-600 transition-colors duration-300">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <div className="flex items-center space-x-2">
              {discountedPrice ? (
                <>
                  <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    ₹{Math.round(discountedPrice)}
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    {product.price}
                  </span>
                </>
              ) : (
                <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  {product.price}
                </span>
              )}
            </div>
            {discountedPrice && (
              <span className="text-xs text-green-600 font-semibold">
                Save ₹{Math.round(product.numericPrice - discountedPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {/* Quick Add Button */}
            <button
              onClick={handleAddToCart}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white p-3 rounded-full transition-all duration-300 group-hover:scale-125 transform shadow-lg hover:shadow-xl"
              title="Add to Cart"
            >
              <Plus className="h-5 w-5" />
            </button>

            {/* Full Add to Cart Button (visible on hover) */}
            <button
              onClick={handleAddToCart}
              className="hidden group-hover:flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>

        {/* Stock Status */}
        <div className="mt-3 flex items-center justify-between">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
            product.inStock 
              ? 'text-green-700 bg-green-100' 
              : 'text-red-700 bg-red-100'
          }`}>
            {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
          </span>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {product.tags.slice(0, 2).map((tag, index) => (
              <span 
                key={index}
                className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
