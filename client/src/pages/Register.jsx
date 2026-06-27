import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../redux/authSlice';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { isAuthenticated, loading, error } = useSelector(state => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [isAuthenticated, error, navigate, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      return toast.error('Please fill in all required fields');
    }
    dispatch(registerUser(formData))
      .unwrap()
      .then(() => {
        toast.success('Registration successful! Please login.');
        navigate('/login');
      })
      .catch((err) => {
        // error handled by useEffect
      });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-primary/5 blur-3xl pointer-events-none"></div>
      
      <div className="max-w-2xl w-full glass rounded-3xl p-8 sm:p-10 animate-fade-in relative z-10 border border-white/10 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-slate-400">Join ShopVibe for a premium experience</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
          </div>
          
          <div className="mb-5">
            <label className="block text-sm text-slate-400 mb-2 font-medium">Password *</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 234 567 890"
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm text-slate-400 mb-2 font-medium">Delivery Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main St, City"
                className="w-full bg-surface/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
        
        <div className="mt-8 text-center border-t border-white/5 pt-6">
          <p className="text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-light hover:text-white font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
