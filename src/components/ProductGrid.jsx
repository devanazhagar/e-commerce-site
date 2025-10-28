import React, { useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from './ProductCard';
import { products, categories } from '../data/products';

const ProductGrid = () => {
  const { searchQuery, selectedCategory, setSelectedCategory, sortBy, setSortBy } = useProducts();

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        product =>
          product.name.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.features.some(feature => feature.toLowerCase().includes(query))
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // featured - keep original order
        break;
    }

    return filtered;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Filters and Sort */}
      <div className="mb-8 space-y-6">
        {/* Category Filter */}
        <div>
          <h3 className="text-sm font-semibold text-gray-400 mb-3 tracking-wider">CATEGORIES</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded-full font-bold transition-all duration-300 transform hover:scale-105 tracking-wider text-sm ${
                  selectedCategory === category.id
                    ? 'bg-[#00D4FF] text-[#000814] shadow-lg shadow-[#00D4FF]/50'
                    : 'bg-white/5 backdrop-blur-md text-gray-400 border-2 border-[#00D4FF]/20 hover:border-[#00D4FF]/50 hover:text-white'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Sort and Results Count */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="text-gray-400">
            <span className="text-2xl font-bold text-white">{filteredProducts.length}</span> products found
            {searchQuery && (
              <span className="ml-2">
                for "<span className="text-[#00D4FF]">{searchQuery}</span>"
              </span>
            )}
          </div>

          <div className="flex items-center space-x-3">
            <label className="text-sm text-gray-400 font-medium tracking-wider">SORT BY:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-white/5 backdrop-blur-md border-2 border-[#00D4FF]/20 rounded-full text-white focus:outline-none focus:border-[#00D4FF] focus:ring-2 focus:ring-[#00D4FF]/30 cursor-pointer transition-all duration-300"
            >
              <option value="featured" className="bg-gray-900">Featured</option>
              <option value="price-low" className="bg-gray-900">Price: Low to High</option>
              <option value="price-high" className="bg-gray-900">Price: High to Low</option>
              <option value="rating" className="bg-gray-900">Highest Rated</option>
              <option value="name" className="bg-gray-900">Name</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="inline-block p-8 bg-white/5 backdrop-blur-md rounded-3xl border-2 border-[#00D4FF]/20">
            <svg
              className="w-24 h-24 mx-auto mb-4 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-2xl font-bold text-white mb-2 tracking-wider">NO PRODUCTS FOUND</h3>
            <p className="text-gray-400">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
              }}
              className="mt-6 px-6 py-3 bg-white hover:bg-[#00D4FF] text-[#000814] rounded-full font-bold hover:shadow-lg hover:shadow-[#00D4FF]/50 transition-all duration-300 transform hover:scale-105 tracking-wider"
            >
              CLEAR FILTERS
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;

