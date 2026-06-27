import React, { useState } from 'react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'products', label: 'Products', icon: '📦' },
    { id: 'add-product', label: 'Add Product', icon: '➕' },
    { id: 'orders', label: 'Orders', icon: '🛒' }
  ];

  return (
    <>
      <button 
        className="md:hidden fixed bottom-6 right-6 z-50 bg-primary w-14 h-14 rounded-full shadow-lg shadow-primary/30 flex items-center justify-center text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {isOpen ? (
            <path d="M18 6 6 18M6 6l12 12"/>
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16"/>
          )}
        </svg>
      </button>

      <div className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-surface border-r border-white/5 p-6 pt-28 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:pt-6
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6 ml-2">Admin Panel</h2>
        
        <nav className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsOpen(false); }}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-primary/20 text-primary-light border-l-2 border-primary' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Sidebar;
