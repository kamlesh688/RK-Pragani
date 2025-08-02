export interface Product {
  id: number;
  name: string;
  price: string;
  numericPrice: number; // For sorting/filtering
  image: string;
  rating: number;
  badge?: string;
  category: string;
  subCategory?: string;
  description: string;
  inStock: boolean;
  discount?: number;
  tags: string[];
}

export const products: Product[] = [
  // Bakery & Fresh
  {
    id: 1,
    name: 'Fresh White Bread',
    price: '₹45',
    numericPrice: 45,
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    badge: 'Bestseller',
    category: 'Bakery & Fresh',
    subCategory: 'Bread',
    description: 'Freshly baked white bread, soft and fluffy. Baked daily at 5 AM.',
    inStock: true,
    tags: ['bread', 'fresh', 'daily', 'bakery', 'white']
  },
  {
    id: 2,
    name: 'Croissants',
    price: '₹25/pc',
    numericPrice: 25,
    image: 'https://images.pexels.com/photos/209196/pexels-photo-209196.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    badge: 'Fresh',
    category: 'Bakery & Fresh',
    subCategory: 'Pastries',
    description: 'Buttery, flaky croissants made with authentic French technique.',
    inStock: true,
    tags: ['croissant', 'pastry', 'french', 'butter', 'fresh']
  },
  {
    id: 3,
    name: 'Chocolate Cake',
    price: '₹350',
    numericPrice: 350,
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.9,
    badge: 'New',
    category: 'Bakery & Fresh',
    subCategory: 'Cakes',
    description: 'Rich chocolate cake with premium cocoa, perfect for celebrations.',
    inStock: true,
    tags: ['cake', 'chocolate', 'celebration', 'sweet', 'premium']
  },
  {
    id: 4,
    name: 'Whole Wheat Bread',
    price: '₹55',
    numericPrice: 55,
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    category: 'Bakery & Fresh',
    subCategory: 'Bread',
    description: 'Healthy whole wheat bread packed with fiber and nutrients.',
    inStock: true,
    tags: ['bread', 'wheat', 'healthy', 'fiber', 'nutritious']
  },

  // Grocery - Fruits & Vegetables
  {
    id: 5,
    name: 'Organic Bananas',
    price: '₹60/kg',
    numericPrice: 60,
    image: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    badge: 'Fresh',
    category: 'Grocery',
    subCategory: 'Fruits',
    description: 'Sweet, ripe organic bananas rich in potassium and vitamins.',
    inStock: true,
    discount: 10,
    tags: ['banana', 'organic', 'fruit', 'potassium', 'healthy']
  },
  {
    id: 6,
    name: 'Mixed Vegetables',
    price: '₹120/kg',
    numericPrice: 120,
    image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    badge: 'Organic',
    category: 'Grocery',
    subCategory: 'Vegetables',
    description: 'Fresh mix of seasonal vegetables, perfect for healthy cooking.',
    inStock: true,
    discount: 10,
    tags: ['vegetables', 'mixed', 'organic', 'seasonal', 'healthy']
  },
  {
    id: 7,
    name: 'Fresh Tomatoes',
    price: '₹40/kg',
    numericPrice: 40,
    image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.4,
    category: 'Grocery',
    subCategory: 'Vegetables',
    description: 'Fresh, juicy tomatoes perfect for cooking and salads.',
    inStock: true,
    discount: 10,
    tags: ['tomatoes', 'fresh', 'juicy', 'cooking', 'salad']
  },
  {
    id: 8,
    name: 'Green Apples',
    price: '₹180/kg',
    numericPrice: 180,
    image: 'https://images.pexels.com/photos/209449/pexels-photo-209449.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    category: 'Grocery',
    subCategory: 'Fruits',
    description: 'Crisp green apples, great for snacking and baking.',
    inStock: true,
    tags: ['apple', 'green', 'crisp', 'snack', 'healthy']
  },

  // Grocery - Dairy & Beverages
  {
    id: 9,
    name: 'Fresh Milk',
    price: '₹55/L',
    numericPrice: 55,
    image: 'https://images.pexels.com/photos/416817/pexels-photo-416817.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    badge: 'Daily',
    category: 'Grocery',
    subCategory: 'Dairy',
    description: 'Pure, fresh milk delivered daily from local farms.',
    inStock: true,
    tags: ['milk', 'fresh', 'daily', 'dairy', 'pure']
  },
  {
    id: 10,
    name: 'Greek Yogurt',
    price: '₹120/500g',
    numericPrice: 120,
    image: 'https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    category: 'Grocery',
    subCategory: 'Dairy',
    description: 'Thick, creamy Greek yogurt packed with protein.',
    inStock: true,
    tags: ['yogurt', 'greek', 'protein', 'creamy', 'healthy']
  },

  // Medical & Health
  {
    id: 11,
    name: 'Vitamin C Tablets',
    price: '₹150',
    numericPrice: 150,
    image: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    category: 'Medical & Health',
    subCategory: 'Supplements',
    description: 'High-quality Vitamin C supplements for immune support.',
    inStock: true,
    tags: ['vitamin', 'supplement', 'immune', 'health', 'tablets']
  },
  {
    id: 12,
    name: 'Pain Relief Gel',
    price: '₹85',
    numericPrice: 85,
    image: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.3,
    category: 'Medical & Health',
    subCategory: 'Medicine',
    description: 'Fast-acting pain relief gel for muscle and joint pain.',
    inStock: true,
    tags: ['pain', 'relief', 'gel', 'muscle', 'joint']
  },

  // Cosmetics
  {
    id: 13,
    name: 'Face Wash',
    price: '₹120',
    numericPrice: 120,
    image: 'https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.4,
    category: 'Cosmetics',
    subCategory: 'Skincare',
    description: 'Gentle face wash for all skin types with natural ingredients.',
    inStock: true,
    tags: ['face', 'wash', 'skincare', 'gentle', 'natural']
  },
  {
    id: 14,
    name: 'Moisturizer',
    price: '₹200',
    numericPrice: 200,
    image: 'https://images.pexels.com/photos/2536965/pexels-photo-2536965.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    category: 'Cosmetics',
    subCategory: 'Skincare',
    description: 'Hydrating moisturizer with SPF protection for daily use.',
    inStock: true,
    tags: ['moisturizer', 'hydrating', 'spf', 'skincare', 'daily']
  },

  // Daily Essentials
  {
    id: 15,
    name: 'Dish Soap',
    price: '₹45',
    numericPrice: 45,
    image: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.2,
    category: 'Daily Essentials',
    subCategory: 'Cleaning',
    description: 'Effective dish soap that cuts through grease easily.',
    inStock: true,
    tags: ['dish', 'soap', 'cleaning', 'grease', 'kitchen']
  },
  {
    id: 16,
    name: 'Toilet Paper',
    price: '₹160/pack',
    numericPrice: 160,
    image: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.1,
    category: 'Daily Essentials',
    subCategory: 'Personal Care',
    description: 'Soft, strong toilet paper pack of 8 rolls.',
    inStock: true,
    tags: ['toilet', 'paper', 'soft', 'strong', 'pack']
  },
  {
    id: 17,
    name: 'All-Purpose Cleaner',
    price: '₹95',
    numericPrice: 95,
    image: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.3,
    category: 'Daily Essentials',
    subCategory: 'Cleaning',
    description: 'Multi-surface cleaner for all your household cleaning needs.',
    inStock: true,
    tags: ['cleaner', 'all-purpose', 'multi-surface', 'household', 'cleaning']
  },

  // Additional Products
  {
    id: 18,
    name: 'Basmati Rice',
    price: '₹180/kg',
    numericPrice: 180,
    image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    badge: 'Premium',
    category: 'Grocery',
    subCategory: 'Grains',
    description: 'Premium quality basmati rice with long grains and aromatic fragrance.',
    inStock: true,
    tags: ['rice', 'basmati', 'premium', 'grains', 'aromatic']
  },
  {
    id: 19,
    name: 'Honey',
    price: '₹250/500g',
    numericPrice: 250,
    image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    badge: 'Natural',
    category: 'Grocery',
    subCategory: 'Natural Foods',
    description: 'Pure natural honey sourced from local beekeepers.',
    inStock: true,
    tags: ['honey', 'natural', 'pure', 'local', 'sweet']
  },
  {
    id: 20,
    name: 'Green Tea',
    price: '₹180/100g',
    numericPrice: 180,
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.5,
    category: 'Grocery',
    subCategory: 'Beverages',
    description: 'Premium green tea leaves rich in antioxidants.',
    inStock: true,
    tags: ['tea', 'green', 'antioxidants', 'premium', 'healthy']
  }
];

export const categories = [
  'All Categories',
  'Grocery',
  'Bakery & Fresh',
  'Medical & Health',
  'Cosmetics',
  'Daily Essentials'
];

export const subCategories: { [key: string]: string[] } = {
  'Grocery': ['All', 'Fruits', 'Vegetables', 'Dairy', 'Grains', 'Beverages', 'Natural Foods'],
  'Bakery & Fresh': ['All', 'Bread', 'Cakes', 'Pastries'],
  'Medical & Health': ['All', 'Medicine', 'Supplements'],
  'Cosmetics': ['All', 'Skincare', 'Makeup'],
  'Daily Essentials': ['All', 'Cleaning', 'Personal Care']
};

// Search and filter functions
export const searchProducts = (
  searchTerm: string,
  category: string = 'All Categories',
  subCategory: string = 'All',
  minPrice: number = 0,
  maxPrice: number = 1000,
  sortBy: 'name' | 'price' | 'rating' = 'name',
  sortOrder: 'asc' | 'desc' = 'asc'
): Product[] => {
  let filtered = products.filter((product) => {
    // Text search in name, description, and tags
    const matchesSearch = searchTerm === '' || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    // Category filter
    const matchesCategory = category === 'All Categories' || product.category === category;

    // Sub-category filter
    const matchesSubCategory = subCategory === 'All' || product.subCategory === subCategory;

    // Price filter
    const matchesPrice = product.numericPrice >= minPrice && product.numericPrice <= maxPrice;

    // In stock filter
    const inStock = product.inStock;

    return matchesSearch && matchesCategory && matchesSubCategory && matchesPrice && inStock;
  });

  // Sort results
  filtered.sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'price':
        comparison = a.numericPrice - b.numericPrice;
        break;
      case 'rating':
        comparison = a.rating - b.rating;
        break;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  return filtered;
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'All Categories') return products;
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = (limit: number = 6): Product[] => {
  return products
    .filter(product => product.badge)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};

export const getDiscountedProducts = (): Product[] => {
  return products.filter(product => product.discount && product.discount > 0);
};
