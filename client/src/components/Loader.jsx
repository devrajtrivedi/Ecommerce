import React from 'react';

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
        <div 
          className="absolute inset-2 border-4 border-transparent border-t-primary-light rounded-full animate-spin" 
          style={{animationDirection: 'reverse', animationDuration: '0.8s'}}
        ></div>
      </div>
    </div>
  );
};

export default Loader;
