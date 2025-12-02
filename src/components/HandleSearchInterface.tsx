import React, { useState } from 'react';
import { SearchIcon } from './Icons';
import HandlePaymentModal from './HandlePaymentModal';

const RECENT_SEARCHES = [
  { label: 'HELLO', active: true },
  { label: 'ALICE', active: false },
  { label: 'CRYPTO', active: false },
  { label: 'WALLET', active: false },
  { label: 'SUI', active: false },
];

interface HandleSearchInterfaceProps {
  onConnectWallet: () => void;
}

const HandleSearchInterface: React.FC<HandleSearchInterfaceProps> = ({ onConnectWallet }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="w-full max-w-2xl mx-auto relative group">
      {/* Decorative Blur */}
      <div className="absolute -inset-0.5 bg-linear-to-r from-blue-300 to-indigo-300 rounded-[2.5rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
      
      {/* Main Glass Card */}
      <div className="relative bg-white/60 backdrop-blur-2xl rounded-[2.5rem] p-6 sm:p-10 shadow-[0_8px_40px_0_rgba(31,38,135,0.05)] border border-white/40 ring-1 ring-white/20 min-h-[400px] flex flex-col">
        
        {/* Search Bar - Vibrant but glass-like */}
        <div className="relative mb-6">
          <div className="h-16 w-full bg-brand-600/90 backdrop-blur-md rounded-full flex items-center px-2 pl-8 shadow-xl shadow-brand-600/20 focus-within:ring-4 focus-within:ring-brand-500/20 transition-all border border-white/10">
            <input 
              type="text" 
              placeholder="YOUR NAME"
              className="flex-1 bg-transparent text-white font-display font-bold text-xl tracking-wide placeholder-white/40 outline-none uppercase"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-600 hover:scale-105 active:scale-95 transition-transform shadow-sm">
              <SearchIcon className="w-6 h-6 stroke-[3px]" />
            </button>
          </div>
        </div>

        {/* Recent Searches */}
        <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <span className="text-sm font-bold text-brand-900/50 whitespace-nowrap mr-1">RECENT SEARCH</span>
          {RECENT_SEARCHES.map((tag, idx) => (
            <button 
              key={idx}
              className={`
                px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all border
                ${tag.active 
                  ? 'bg-red-500 text-white shadow-md shadow-red-500/20 border-red-400' 
                  : 'bg-white/40 backdrop-blur-sm text-brand-600 border-white/40 hover:bg-white/60'
                }
              `}
            >
              {tag.label}
            </button>
          ))}
        </div>

        {/* Results Section */}
        <div className="flex-1">
          <h3 className="text-sm font-bold text-brand-500 mb-3 uppercase tracking-wider pl-1">Available</h3>
          
          <div className="group/item relative bg-linear-to-r from-white/60 to-white/30 backdrop-blur-md border border-white/60 rounded-2xl p-4 flex items-center justify-between hover:border-brand-300 hover:shadow-lg transition-all cursor-pointer shadow-sm">
            <span className="text-lg font-bold text-brand-900">@HELLO</span>
            <span className="text-sm font-extrabold text-brand-500 bg-brand-100/80 backdrop-blur-sm px-3 py-1 rounded-lg border border-brand-200/50">PREMIUM</span>
          </div>
          
          {/* Placeholder for more results/empty state */}
          <div className="mt-4 opacity-40 space-y-3">
             <div className="h-14 w-full border border-dashed border-brand-900/20 rounded-2xl bg-white/10"></div>
             <div className="h-14 w-full border border-dashed border-brand-900/20 rounded-2xl bg-white/10"></div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center mt-8">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-16 py-4 bg-brand-600 hover:bg-brand-700 text-white text-xl font-bold rounded-full shadow-xl shadow-brand-600/30 hover:shadow-2xl hover:-translate-y-1 transition-all backdrop-blur-sm"
          >
            $ 500
          </button>
        </div>

      </div>

      <HandlePaymentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        handleName="HELLO"
        onConnectWallet={onConnectWallet}
      />
    </div>
  );
};

export default HandleSearchInterface;