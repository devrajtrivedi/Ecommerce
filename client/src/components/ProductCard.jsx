import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleCardClick = (e) => {
    // Only navigate if the user didn't click the Add to Cart button
    if (!e.target.closest('button')) {
      navigate(`/product/${product._id}`);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart({ productId: product._id, quantity: 1 }))
      .unwrap()
      .then(() => {
        toast.success('Added to cart');
      })
      .catch((err) => {
        toast.error(err || 'Failed to add to cart');
      });
  };

  const discountedPrice = product.discount > 0 
    ? product.price - (product.price * product.discount / 100) 
    : product.price;

  return (
    <div 
      onClick={handleCardClick}
      className="bg-surface rounded-2xl border border-white/5 overflow-hidden group hover-lift cursor-pointer flex flex-col h-full"
    >
      <div className="relative overflow-hidden h-56 bg-slate-800">
        <img 
          src={product.images && product.images.length > 0 ? product.images[0].url : 'https://placehold.co/400x300/1e293b/a78bfa?text=No+Image'} 
          alt={product.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.discount > 0 && (
          <div className="absolute top-3 right-3 bg-error text-white text-xs font-bold px-2 py-1 rounded-full">
            -{product.discount}%
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-lg rotate-12 bg-red-600/80 px-4 py-1 rounded">Out of Stock</span>
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="text-xs text-primary-light uppercase tracking-wider mb-1">
          {product.category}
        </div>
        
        <h3 className="font-heading font-semibold text-white line-clamp-1 mb-2">
          {product.title}
        </h3>
        
        <div className="flex items-center gap-1 mb-4">
          <div className="text-accent text-sm">
            {'★'.repeat(Math.round(product.ratings || 0))}{'☆'.repeat(5 - Math.round(product.ratings || 0))}
          </div>
          <span className="text-xs text-slate-500">({product.numOfReviews})</span>
        </div>
        
        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-3">
            {product.discount > 0 ? (
              <>
                <span className="text-xl font-bold text-white">${discountedPrice.toFixed(2)}</span>
                <span className="text-sm text-slate-500 line-through">${product.price.toFixed(2)}</span>
              </>
            ) : (
              <span className="text-xl font-bold text-white">${product.price.toFixed(2)}</span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-2.5 rounded-xl font-semibold transition-all ${
              product.stock === 0 
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                : 'bg-primary hover:bg-primary-dark text-white'
            }`}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
