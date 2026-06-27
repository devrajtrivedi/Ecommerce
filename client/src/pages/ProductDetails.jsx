import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/productSlice';
import { addToCart } from '../redux/cartSlice';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  
  const { product, loading, error } = useSelector(state => state.product);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (loading) return <Loader />;
  
  if (error) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="bg-error/10 border border-error/20 text-error p-6 rounded-xl text-center max-w-md">
        <h2 className="text-xl font-bold mb-2">Error Loading Product</h2>
        <p>{error}</p>
        <Link to="/" className="inline-block mt-4 text-primary-light hover:text-white transition-colors">Return to Home</Link>
      </div>
    </div>
  );

  if (!product) return null;

  const handleAddToCart = () => {
    dispatch(addToCart({ productId: product._id, quantity }))
      .unwrap()
      .then(() => toast.success('Added to cart'))
      .catch(err => toast.error(err || 'Failed to add to cart'));
  };

  const discountedPrice = product.discount > 0 
    ? product.price - (product.price * product.discount / 100) 
    : product.price;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="flex text-sm text-slate-400 mb-8">
        <Link to="/" className="hover:text-primary-light transition-colors">Home</Link>
        <span className="mx-2">/</span>
        <Link to={`/?category=${product.category}`} className="hover:text-primary-light transition-colors">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-white truncate max-w-[200px]">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Left: Images */}
        <div className="space-y-4 animate-slide-in">
          <div className="aspect-[4/3] rounded-3xl bg-surface overflow-hidden border border-white/5 relative">
            {product.images && product.images.length > 0 ? (
              <img 
                src={product.images[0].url} 
                alt={product.title} 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-surface to-slate-800 flex items-center justify-center text-slate-500">
                No Image Available
              </div>
            )}
            
            {product.discount > 0 && (
              <div className="absolute top-4 right-4 bg-error text-white font-bold px-3 py-1.5 rounded-full shadow-lg shadow-error/20">
                {product.discount}% OFF
              </div>
            )}
          </div>
        </div>

        {/* Right: Details */}
        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="inline-block bg-primary/20 text-primary-light text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            {product.category}
          </div>
          
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1 bg-surface px-3 py-1.5 rounded-lg border border-white/5">
              <span className="text-accent">★</span>
              <span className="font-bold text-white">{product.ratings || 0}</span>
            </div>
            <span className="text-slate-400 text-sm hover:text-white transition-colors cursor-pointer">
              {product.numOfReviews} Reviews
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-sm text-slate-400">
              Brand: <span className="font-semibold text-white">{product.brand}</span>
            </span>
          </div>
          
          <div className="mb-8">
            <div className="flex items-end gap-3 mb-2">
              <span className="text-4xl font-bold text-white">${discountedPrice.toFixed(2)}</span>
              {product.discount > 0 && (
                <span className="text-xl text-slate-500 line-through mb-1">${product.price.toFixed(2)}</span>
              )}
            </div>
            <div className={`text-sm font-medium ${product.stock > 0 ? 'text-success' : 'text-error'}`}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
            </div>
          </div>
          
          <div className="prose prose-invert max-w-none text-slate-400 mb-8 leading-relaxed">
            <p>{product.description}</p>
          </div>
          
          <div className="p-6 rounded-2xl glass border border-white/5 shadow-xl shadow-black/10">
            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center bg-surface border border-white/10 rounded-xl overflow-hidden h-14">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-12 h-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </button>
                <div className="w-12 h-full flex items-center justify-center font-bold text-lg border-x border-white/5">
                  {quantity}
                </div>
                <button 
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="w-12 h-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </button>
              </div>
              <p className="text-sm text-slate-400 font-medium">Quantity</p>
            </div>
            
            <button 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                product.stock === 0 
                  ? 'bg-surface-hover text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-primary to-primary-dark text-white hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5'
              }`}
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="border-t border-white/5 pt-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <h2 className="font-heading text-2xl font-bold text-white mb-8">Customer Reviews</h2>
        
        {product.reviews && product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.reviews.map((review, index) => (
              <div key={index} className="glass p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/50 to-primary-dark flex items-center justify-center text-white font-bold">
                      {review.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-white">{review.name}</p>
                      <div className="text-accent text-sm">
                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500">
                    {new Date(review.createdAt || Date.now()).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-slate-300 italic">"{review.comment}"</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-surface/30 border border-white/5 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-3">💬</div>
            <h3 className="text-lg font-bold text-white mb-1">No reviews yet</h3>
            <p className="text-slate-400">Be the first to review this product!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
