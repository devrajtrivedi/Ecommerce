import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createOrder, resetOrderSuccess } from '../redux/orderSlice';
import { clearCart } from '../redux/cartSlice';
import { toast } from 'react-toastify';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { cartItems } = useSelector(state => state.cart);
  const { user } = useSelector(state => state.auth);
  const { loading, success, error } = useSelector(state => state.order);

  const [formData, setFormData] = useState({
    address: user?.address || '',
    city: '',
    state: '',
    pincode: '',
    phone: user?.phone || ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('COD');

  useEffect(() => {
    if (cartItems?.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  useEffect(() => {
    if (success) {
      toast.success('Order placed successfully!');
      dispatch(clearCart());
      dispatch(resetOrderSuccess());
      navigate('/profile');
    }
    if (error) {
      toast.error(error);
    }
  }, [success, error, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    
    if (!formData.address || !formData.city || !formData.state || !formData.pincode || !formData.phone) {
      return toast.error('Please fill all shipping details');
    }
    
    dispatch(createOrder({
      shippingAddress: formData,
      paymentMethod
    }));
  };

  const subtotal = cartItems?.reduce((acc, item) => {
    const itemPrice = item.product.discount > 0 
      ? item.product.price - (item.product.price * item.product.discount / 100) 
      : item.product.price;
    return acc + (itemPrice * item.quantity);
  }, 0) || 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="font-heading text-3xl font-bold text-white mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Shipping Form */}
        <div className="animate-slide-in">
          <div className="glass rounded-3xl p-8 border border-white/10 shadow-xl shadow-black/20">
            <h2 className="font-heading text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm">1</span>
              Shipping Details
            </h2>
            
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-5">
              <div>
                <label className="block text-sm text-slate-400 mb-2 font-medium">Street Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="123 Main St, Apartment 4B"
                  rows="3"
                  className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none resize-none"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-slate-400 mb-2 font-medium">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="New York"
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2 font-medium">State/Province *</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="NY"
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-slate-400 mb-2 font-medium">Zip / Postal Code *</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="10001"
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2 font-medium">Phone Number *</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 8900"
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                </div>
              </div>
            </form>
            
            <div className="mt-10 pt-8 border-t border-white/5">
              <h2 className="font-heading text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-sm">2</span>
                Payment Method
              </h2>
              
              <div className="space-y-3">
                <label className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                  paymentMethod === 'COD' 
                    ? 'border-primary bg-primary/10' 
                    : 'border-white/10 bg-surface/50 hover:bg-surface'
                }`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="COD" 
                    checked={paymentMethod === 'COD'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-5 h-5 text-primary bg-slate-800 border-white/20 focus:ring-primary/50 focus:ring-offset-slate-900" 
                  />
                  <div>
                    <div className="font-bold text-white">Cash on Delivery (COD)</div>
                    <div className="text-sm text-slate-400 mt-1">Pay when you receive your order</div>
                  </div>
                </label>
                
                {/* Placeholder for future payment methods */}
                <label className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-surface/20 opacity-60 cursor-not-allowed">
                  <input type="radio" disabled className="w-5 h-5" />
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      Credit Card <span className="bg-primary/20 text-primary-light text-[10px] uppercase px-2 py-0.5 rounded">Coming Soon</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right: Order Summary */}
        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="glass rounded-3xl p-8 border border-white/10 sticky top-28 shadow-xl shadow-black/20">
            <h2 className="font-heading text-xl font-bold text-white mb-6">Order Review</h2>
            
            <div className="max-h-64 overflow-y-auto pr-2 mb-6 space-y-4">
              {cartItems?.map((item) => (
                <div key={item._id} className="flex items-center gap-4 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <div className="w-16 h-16 rounded-lg bg-surface overflow-hidden flex-shrink-0">
                    <img 
                      src={item.product?.images?.[0]?.url || 'https://placehold.co/100x100/1e293b/a78bfa?text=IMG'} 
                      alt={item.product?.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-medium text-sm line-clamp-1">{item.product?.title}</h4>
                    <div className="text-slate-400 text-sm mt-1">Qty: {item.quantity}</div>
                  </div>
                  <div className="font-bold text-white">
                    ${(
                      (item.product?.discount > 0 
                        ? item.product.price - (item.product.price * item.product.discount / 100) 
                        : item.product?.price) * item.quantity
                    ).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-white/10 pt-6 space-y-4 mb-6">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span className="text-success font-medium">Free</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Tax</span>
                <span className="text-white">$0.00</span>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-6 mb-8">
              <div className="flex justify-between items-end">
                <span className="font-bold text-white text-lg">Total</span>
                <span className="font-bold text-3xl text-primary-light">${subtotal.toFixed(2)}</span>
              </div>
            </div>
            
            <button
              type="submit"
              form="checkout-form"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:transform-none"
            >
              {loading ? 'Processing...' : 'Place Order'}
            </button>
            
            <Link to="/cart" className="block text-center mt-4 text-slate-400 hover:text-white transition-colors">
              Return to Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
