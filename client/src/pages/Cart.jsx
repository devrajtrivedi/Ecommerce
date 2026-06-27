import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCart, updateCartItem, removeFromCart } from '../redux/cartSlice';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems, loading } = useSelector(state => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const handleUpdateQuantityDirect = (productId, currentQuantity, change, maxStock) => {
     const newQuantity = currentQuantity + change;
     if (newQuantity < 1) return;
     if (newQuantity > maxStock) return toast.warning('Maximum stock reached');
     dispatch(updateCartItem({ productId, quantity: newQuantity }));
  }

  const handleRemove = (productId) => {
    dispatch(removeFromCart(productId))
      .unwrap()
      .then(() => toast.success('Item removed'))
      .catch(err => toast.error(err || 'Failed to remove item'));
  };

  if (loading) return <Loader />;

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-48 h-48 mb-8 opacity-50 grayscale mix-blend-screen">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-primary w-full h-full"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
        </div>
        <h2 className="font-heading text-3xl font-bold text-white mb-4">Your cart is empty</h2>
        <p className="text-slate-400 mb-8 max-w-md text-center">Looks like you haven't added anything to your cart yet. Discover our premium collection!</p>
        <Link to="/" className="bg-gradient-to-r from-primary to-primary-dark text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-1 transition-all">
          Start Shopping
        </Link>
      </div>
    );
  }

  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.product.discount > 0 
      ? item.product.price - (item.product.price * item.product.discount / 100) 
      : item.product.price;
    return acc + (itemPrice * item.quantity);
  }, 0);
  
  const originalTotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discountAmount = originalTotal - subtotal;
  const total = subtotal;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="font-heading text-3xl font-bold text-white mb-8">Shopping Cart <span className="text-slate-500 font-normal text-xl ml-2">({cartItems.length} items)</span></h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => {
            const product = item.product;
            if (!product) return null;
            const price = product.discount > 0 
              ? product.price - (product.price * product.discount / 100) 
              : product.price;
              
            return (
              <div key={item._id} className="glass flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors group">
                {/* Image */}
                <div className="w-full sm:w-28 h-32 sm:h-28 rounded-xl bg-surface overflow-hidden flex-shrink-0 relative">
                  <img 
                    src={product.images?.[0]?.url || 'https://placehold.co/100x100/1e293b/a78bfa?text=IMG'} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {/* Details */}
                <div className="flex-1 flex flex-col w-full">
                  <div className="flex justify-between items-start mb-1">
                    <Link to={`/product/${product._id}`} className="font-bold text-white hover:text-primary-light transition-colors line-clamp-1 pr-4">
                      {product.title}
                    </Link>
                    <button 
                      onClick={() => handleRemove(product._id)}
                      className="text-slate-500 hover:text-error transition-colors p-1 -mr-1"
                      title="Remove item"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  </div>
                  
                  <div className="text-sm text-slate-400 mb-4">{product.brand}</div>
                  
                  <div className="flex items-center justify-between mt-auto">
                    {/* Quantity Control */}
                    <div className="flex items-center bg-surface border border-white/10 rounded-lg h-9 overflow-hidden">
                      <button 
                        onClick={() => handleUpdateQuantityDirect(product._id, item.quantity, -1, product.stock)}
                        className="w-9 h-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                      </button>
                      <div className="w-10 h-full flex items-center justify-center text-sm font-bold text-white border-x border-white/5">
                        {item.quantity}
                      </div>
                      <button 
                        onClick={() => handleUpdateQuantityDirect(product._id, item.quantity, 1, product.stock)}
                        className="w-9 h-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                      </button>
                    </div>
                    
                    {/* Price */}
                    <div className="text-right">
                      <div className="font-bold text-white text-lg">${(price * item.quantity).toFixed(2)}</div>
                      {product.discount > 0 && (
                        <div className="text-xs text-success">Saved ${( (product.price - price) * item.quantity ).toFixed(2)}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="glass rounded-2xl p-6 border border-white/10 sticky top-28 shadow-xl shadow-black/20">
            <h2 className="font-heading text-xl font-bold text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-400">
                <span>Items ({cartItems.length})</span>
                <span className="text-white">${originalTotal.toFixed(2)}</span>
              </div>
              
              {discountAmount > 0 && (
                <div className="flex justify-between text-success">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span className="text-white">Free</span>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-4 mb-8">
              <div className="flex justify-between items-end">
                <span className="font-bold text-white text-lg">Total Amount</span>
                <span className="font-bold text-3xl text-white">${total.toFixed(2)}</span>
              </div>
            </div>
            
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all"
            >
              Proceed to Checkout
            </button>
            
            <div className="mt-4 flex items-center justify-center gap-2 text-slate-500 text-xs">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              Secure Checkout Process
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
