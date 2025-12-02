import React from 'react';

interface LandingPageProps {
  onLaunch: () => void;
  onClaim: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLaunch, onClaim }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Hero Section - Centered Vertically */}
      <div className="z-10 text-center px-4 max-w-6xl mx-auto mb-20 sm:mb-32 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <h1 className="font-display font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-600 mb-8 uppercase drop-shadow-sm">
          Private Payments For<br />
          A Multi-Chain World
        </h1>
        
        <p className="text-brand-900/60 font-medium text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          SILO Turns The Wallets You Already Use Into A Privacy-Preserving Hub For
          Sending And Receiving Across Chains
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onLaunch}
            className="px-10 py-4 rounded-full border-2 border-brand-600 text-brand-600 font-bold text-lg hover:bg-brand-50 hover:scale-105 transition-all w-full sm:w-auto min-w-[180px]"
          >
            Launch App
          </button>
          <button
            onClick={onClaim}
            className="px-10 py-4 rounded-full bg-brand-600 text-white font-bold text-lg hover:bg-brand-700 hover:shadow-xl shadow-lg shadow-brand-500/30 hover:scale-105 transition-all w-full sm:w-auto min-w-[240px]"
          >
            Claim your Silo account
          </button>
        </div>
      </div>

      {/* Geometric Visual Footer - Absolute Bottom */}
      <div className="absolute bottom-0 left-0 right-0 w-full z-0 pointer-events-none">
        <div className="w-full h-[30vh] sm:h-[40vh] max-h-[400px]">
           <svg viewBox="0 0 800 300" className="w-full h-full text-brand-200" preserveAspectRatio="xMidYMax slice">
              {/* Grid Lines */}
              <defs>
                <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                  <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5"/>
                </pattern>
                <linearGradient id="prismGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#6366f1" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
                </linearGradient>
              </defs>
              
              {/* Floor Grid */}
              <rect x="0" y="50" width="800" height="400" fill="url(#grid)" transform="perspective(600px) rotateX(25deg) scale(1.4)" className="opacity-60" />

              {/* Decorative nodes on grid */}
              <rect x="50" y="100" width="10" height="10" className="fill-brand-600 animate-pulse" />
              <rect x="740" y="100" width="10" height="10" className="fill-brand-600 animate-pulse" />
              
              {/* Central Prism Shape */}
              <g transform="translate(400, 180)">
                 {/* Shadow */}
                 <path d="M -250 140 L 250 140 L 0 100 Z" fill="#000" fillOpacity="0.1" filter="blur(8px)" />
                 
                 {/* Prism Faces */}
                 <path d="M -280 120 L 0 -80 L 280 120 Z" fill="url(#prismGradient)" className="mix-blend-multiply opacity-90" />
                 <path d="M -280 120 L 0 -80 L 0 120 Z" fill="#2563eb" fillOpacity="0.4" />
              </g>
           </svg>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;