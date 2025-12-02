import React from 'react';
import { PlusIcon } from './Icons';

interface HandlePaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  handleName: string;
  onConnectWallet: () => void;
}

const HandlePaymentModal: React.FC<HandlePaymentModalProps> = ({ isOpen, onClose, handleName, onConnectWallet }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-brand-900/20 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content - High Opacity Glass */}
      <div className="relative w-full max-w-md bg-white/80 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white/60 overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-8 duration-300 ring-1 ring-white/30">
        <div className="p-8">
          <h2 className="text-2xl font-display font-bold text-brand-600 mb-6 uppercase tracking-tight drop-shadow-sm">
            Pay for your @handle
          </h2>

          <div className="space-y-5">
            {/* Handle Readonly */}
            <div>
              <label className="text-xs font-bold text-brand-900/60 mb-2 block">HANDLE</label>
              <div className="w-full bg-blue-50/50 border border-blue-100/50 rounded-lg px-4 py-3 text-brand-900 font-bold backdrop-blur-sm">
                @{handleName.toUpperCase()}
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="text-xs font-bold text-brand-900/60 mb-2 block">DURATION</label>
              <div className="w-full bg-blue-50/50 border border-blue-100/50 rounded-lg px-4 py-3 flex justify-between items-center text-brand-900 font-bold backdrop-blur-sm">
                <span>1 YEAR FREE</span>
                <span>0 USD</span>
              </div>
            </div>

            {/* Discount */}
            <div className="flex items-center justify-between py-1">
              <label className="text-sm font-bold text-brand-600">APPLY DISCOUNT</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="radio" name="discount" className="w-4 h-4 text-brand-600 focus:ring-brand-500 border-gray-300 bg-transparent" />
                  <span className="text-sm font-medium text-brand-900/70 group-hover:text-brand-900">Coupon</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="radio" name="discount" className="w-4 h-4 text-brand-600 focus:ring-brand-500 border-gray-300 bg-transparent" />
                  <span className="text-sm font-medium text-brand-900/70 group-hover:text-brand-900">NFT</span>
                </label>
              </div>
            </div>

            {/* Payment Type */}
            <div>
              <label className="text-xs font-bold text-brand-900/60 mb-2 block">PAYMENT TYPE</label>
              <button 
                onClick={onConnectWallet}
                className="w-full bg-blue-100/40 hover:bg-blue-100/60 border border-blue-200/50 transition-colors rounded-lg px-4 py-3 flex justify-between items-center text-brand-700 font-medium group backdrop-blur-sm"
              >
                <span>Connect your Wallet</span>
                <PlusIcon className="w-5 h-5 text-brand-600 group-hover:scale-110 transition-transform" />
              </button>
            </div>

            {/* Info Box */}
            <div className="bg-brand-600/90 backdrop-blur-md rounded-2xl p-4 text-white shadow-inner border border-white/10">
               <p className="text-xs font-medium leading-relaxed opacity-90 mb-3 border-b border-white/20 pb-3">
                 You'll confirm one transaction in your wallet so we can secure this handle on Sui.
               </p>
               <div className="flex justify-between items-end">
                 <div>
                   <p className="text-[10px] opacity-70">Registration expires</p>
                   <p className="text-xs font-bold">Oct 20, 2026</p>
                 </div>
                 <div className="text-right">
                    <p className="text-sm font-medium opacity-80">Total Due</p>
                    <p className="text-lg font-bold">0 USD</p>
                 </div>
               </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex gap-4 mt-8">
            <button 
              onClick={onClose}
              className="flex-1 py-3 rounded-full border-2 border-brand-600/30 text-brand-600 font-bold hover:bg-brand-50 hover:border-brand-600/50 transition-all uppercase text-sm tracking-wide"
            >
              Cancel
            </button>
            <button 
              className="flex-1 py-3 rounded-full bg-brand-600 text-white font-bold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/30 uppercase text-sm tracking-wide"
            >
              Continue
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HandlePaymentModal;