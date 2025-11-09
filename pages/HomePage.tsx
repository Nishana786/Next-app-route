
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-indigo-600 text-white rounded-lg">
        <div className="container mx-auto text-center py-20 px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">Find Your Next Favorite Thing</h1>
          <p className="text-lg md:text-xl text-indigo-200 max-w-2xl mx-auto mb-8">
            High-quality products curated just for you. Explore our collection and elevate your lifestyle.
          </p>
          <Link
            to="/products"
            className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
