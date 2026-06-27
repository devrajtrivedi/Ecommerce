import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../redux/authSlice';
import { fetchMyOrders } from '../redux/orderSlice';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const Profile = () => {
  const dispatch = useDispatch();
  const { user, loading: authLoading } = useSelector(state => state.auth);
  const { orders, loading: orderLoading } = useSelector(state => state.order);
  
  const [activeTab, setActiveTab] = useState('profile');
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });

  useEffect(() => {
    if (activeTab === 'orders') {
      dispatch(fetchMyOrders());
    }
  }, [activeTab, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateProfile(formData))
      .unwrap()
      .then(() => toast.success('Profile updated successfully'))
      .catch(err => toast.error(err || 'Failed to update profile'));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Processing': return 'bg-amber-500/20 text-amber-500 border-amber-500/20';
      case 'Shipped': return 'bg-blue-500/20 text-blue-500 border-blue-500/20';
      case 'Delivered': return 'bg-success/20 text-success border-success/20';
      case 'Cancelled': return 'bg-error/20 text-error border-error/20';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/20';
    }
  };

  if (authLoading) return <Loader />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row items-start gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="glass rounded-3xl p-6 border border-white/5 shadow-xl sticky top-28">
            <div className="text-center mb-8">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg shadow-primary/20">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h2 className="font-heading font-bold text-white text-xl">{user?.name}</h2>
              <p className="text-slate-400 text-sm mb-2">{user?.email}</p>
              <div className="inline-block bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-primary-light uppercase tracking-wider font-semibold">
                {user?.role}
              </div>
            </div>
            
            <nav className="space-y-2 border-t border-white/5 pt-6">
              <button 
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === 'profile' 
                    ? 'bg-primary/20 text-primary-light border border-primary/20' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                My Profile
              </button>
              
              <button 
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === 'orders' 
                    ? 'bg-primary/20 text-primary-light border border-primary/20' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                My Orders
              </button>
            </nav>
            
            <div className="mt-8 text-center text-xs text-slate-500">
              Member since {new Date(user?.createdAt || Date.now()).getFullYear()}
            </div>
          </div>
        </div>
        
        {/* Content Area */}
        <div className="flex-1 w-full animate-fade-in">
          {activeTab === 'profile' ? (
            <div className="glass rounded-3xl p-8 border border-white/5 shadow-xl">
              <h2 className="font-heading text-2xl font-bold text-white mb-6">Profile Details</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-slate-400 mb-2 font-medium">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm text-slate-400 mb-2 font-medium">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-slate-400 mb-2 font-medium">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-slate-400 mb-2 font-medium">Default Delivery Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="3"
                    className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none resize-none"
                  />
                </div>
                
                <div className="pt-4 border-t border-white/5 flex justify-end">
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="px-8 py-3.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-bold hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:transform-none"
                  >
                    {authLoading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="glass rounded-3xl p-8 border border-white/5 shadow-xl min-h-[500px]">
              <h2 className="font-heading text-2xl font-bold text-white mb-6">Order History</h2>
              
              {orderLoading ? (
                <div className="py-12"><Loader /></div>
              ) : orders && orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order._id} className="bg-surface/50 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 border-b border-white/5 pb-4">
                        <div>
                          <p className="text-slate-400 text-sm">Order ID</p>
                          <p className="text-white font-mono font-medium">#{order._id.substring(order._id.length - 8)}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-sm">Date</p>
                          <p className="text-white font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-slate-400 text-sm">Total</p>
                          <p className="text-white font-bold">${order.totalAmount.toFixed(2)}</p>
                        </div>
                        <div>
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="w-16 h-16 rounded-lg bg-slate-800 flex-shrink-0 relative group" title={`${item.quantity}x ${item.product?.title}`}>
                            <img 
                              src={item.product?.images?.[0]?.url || 'https://placehold.co/100x100/1e293b/a78bfa?text=IMG'} 
                              alt={item.product?.title}
                              className="w-full h-full object-cover rounded-lg opacity-80 group-hover:opacity-100 transition-opacity"
                            />
                            {item.quantity > 1 && (
                              <div className="absolute -top-2 -right-2 bg-surface border border-white/10 text-xs font-bold text-white w-5 h-5 flex items-center justify-center rounded-full">
                                {item.quantity}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="text-5xl mb-4">🛒</div>
                  <h3 className="text-xl font-bold text-white mb-2">No orders yet</h3>
                  <p className="text-slate-400 mb-6">You haven't placed any orders.</p>
                  <Link to="/" className="inline-block bg-primary/20 text-primary-light hover:bg-primary/30 px-6 py-3 rounded-xl font-semibold transition-colors border border-primary/20">
                    Start Shopping
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
