import React from 'react';
import { LogoIcon, UserIcon } from './Icons';

interface WalletNotificationProps {
  isVisible: boolean;
  onApprove: () => void;
  onCancel: () => void;
}

const WalletNotification: React.FC<WalletNotificationProps> = ({ isVisible, onApprove, onCancel }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed top-24 right-4 md:right-8 z-90 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in slide-in-from-right-8 duration-500">
      <div className="p-5">
        <div className="flex items-center gap-2 mb-1">
          <LogoIcon className="w-6 h-6 text-brand-600" />
        </div>
        <div className="text-[10px] font-bold text-gray-400 mb-2 font-mono">http://silopay.io</div>
        
        <h3 className="text-lg font-bold text-gray-900 leading-tight">SILO</h3>
        <p className="text-xs font-medium text-gray-500 mb-4">wants to make a transaction from</p>
        
        <div className="bg-linear-to-r from-brand-400 to-cyan-300 p-px rounded-full mb-5">
           <div className="bg-white/90 backdrop-blur-sm rounded-full p-1.5 pl-2 flex items-center gap-2">
             <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
               <UserIcon className="w-4 h-4" />
             </div>
             <div className="flex flex-col leading-none">
               <span className="text-[10px] font-bold text-brand-900">@alice</span>
               <span className="text-[8px] text-gray-500 font-mono">0x127f...gs11</span>
             </div>
           </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={onCancel}
            className="flex-1 py-2 bg-red-600 text-white text-xs font-bold rounded-full hover:bg-red-700 transition-colors shadow-md shadow-red-500/20"
          >
            Cancel
          </button>
          <button 
            onClick={onApprove}
            className="flex-1 py-2 bg-brand-600 text-white text-xs font-bold rounded-full hover:bg-brand-700 transition-colors shadow-md shadow-brand-500/20"
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  );
};

export default WalletNotification;