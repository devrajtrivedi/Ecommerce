import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface/50 pt-16 pb-8 border-t border-white/5 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div>
          <h2 className="font-heading text-2xl font-bold gradient-text mb-4">ShopVibe</h2>
          <p className="text-slate-400">Premium shopping experience for modern consumers.</p>
        </div>
        
        <div>
          <h3 className="font-heading font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link to="/" className="text-slate-400 hover:text-primary-light transition-colors">Home</Link></li>
            <li><Link to="/?category=all" className="text-slate-400 hover:text-primary-light transition-colors">Products</Link></li>
            <li><Link to="/cart" className="text-slate-400 hover:text-primary-light transition-colors">Cart</Link></li>
            <li><Link to="/profile" className="text-slate-400 hover:text-primary-light transition-colors">Profile</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-heading font-semibold text-white mb-4">Support</h3>
          <ul className="space-y-3">
            <li><Link to="#" className="text-slate-400 hover:text-primary-light transition-colors">Contact Us</Link></li>
            <li><Link to="#" className="text-slate-400 hover:text-primary-light transition-colors">FAQ</Link></li>
            <li><Link to="#" className="text-slate-400 hover:text-primary-light transition-colors">Shipping Policy</Link></li>
            <li><Link to="#" className="text-slate-400 hover:text-primary-light transition-colors">Returns</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-heading font-semibold text-white mb-4">Connect</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors">Twitter</a></li>
            <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors">Instagram</a></li>
            <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors">GitHub</a></li>
            <li><a href="#" className="text-slate-400 hover:text-primary-light transition-colors">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-white/5 text-center text-slate-500">
        <p>&copy; {new Date().getFullYear()} ShopVibe. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
