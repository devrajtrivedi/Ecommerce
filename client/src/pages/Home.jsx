import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/productSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { useSearchParams } from 'react-router-dom';

const categories = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Sports', 'Books'];

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector(state => state.product);
  
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';
  
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    dispatch(fetchProducts({ 
      keyword, 
      category: selectedCategory !== 'All' ? selectedCategory : undefined 
    }));
  }, [dispatch, keyword, selectedCategory]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background border-b border-white/5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-primary-light/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-4 animate-fade-in">
            Discover <span className="gradient-text">Premium</span> Products
          </h1>
          <p className="text-slate-400 text-lg md:text-xl mt-4 max-w-2xl mx-auto animate-slide-in">
            Elevate your lifestyle with our curated collection of high-quality products designed for the modern consumer.
          </p>
          <div className="mt-10 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <a href="#products" className="inline-block bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-1 transition-all duration-300">
              Explore Collection
            </a>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-white/5 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto pb-4 gap-3 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-surface text-slate-400 hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="font-heading text-3xl font-bold text-white mb-2">
              {keyword ? `Search Results for "${keyword}"` : 'Featured Products'}
            </h2>
            <p className="text-slate-400">
              {selectedCategory !== 'All' ? `Showing ${selectedCategory} products` : 'Browse our latest arrivals'}
            </p>
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <div className="bg-error/10 border border-error/20 text-error p-4 rounded-xl text-center">
            {error}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass rounded-2xl">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No products found</h3>
            <p className="text-slate-400">Try adjusting your search or category filter.</p>
            {(keyword || selectedCategory !== 'All') && (
              <button 
                onClick={() => { window.location.href = '/'; }}
                className="mt-6 text-primary-light hover:text-white transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
