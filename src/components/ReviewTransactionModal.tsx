import React from 'react';
import type { Token } from '../types';
import { CloseIcon, CopyIcon, InfoIcon } from './Icons';

interface ReviewTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  amount: string;
  token: Token;
  recipient: string;
  fee?: number;
  networkCost?: number;
}

const ReviewTransactionModal: React.FC<ReviewTransactionModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  amount,
  token,
  recipient,
  fee = 0.07,
  networkCost = 0.07,
}) => {
  if (!isOpen) return null;

  // Calculate "They Receive" amount (simplified for demo, usually subtract fees if applicable)
  // For this design, we'll assume they receive a slightly different amount or same depending on fee logic.
  // The screenshot shows slightly less, suggesting fees might be deducted or it's just conversion. 
  // We'll mimic the screenshot's slight deduction logic or just show full amount for simplicity, 
  // but let's make it look calculated.
  const receiveAmount = (parseFloat(amount) * 0.9903).toFixed(2); // Mock calculation

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-brand-900/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Card */}
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-display font-bold text-brand-700 uppercase tracking-tight">Review</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-400"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pb-8 space-y-6">
          
          {/* Sending Section */}
          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-900/60 ml-1">You are sending</span>
            <div className="bg-brand-600 rounded-2xl p-4 text-white flex justify-between items-center shadow-lg shadow-brand-500/20">
              <div>
                <span className="text-[10px] font-bold opacity-60 uppercase block mb-0.5">YOU SEND</span>
                <div className="text-3xl font-display font-bold leading-none">{parseFloat(amount).toFixed(2)}</div>
                <div className="text-[10px] font-bold opacity-60 mt-1">$0</div>
              </div>
              <div className="bg-white rounded-xl py-2 px-3 flex items-center gap-2">
                 <img src={token.iconUrl} alt={token.symbol} className="w-5 h-5 rounded-full" />
                 <span className="text-brand-900 font-bold text-sm">{token.symbol}</span>
                 <div className="text-brand-900 text-xs font-bold opacity-40">$0</div>
              </div>
            </div>
          </div>

          {/* Recipient Pill */}
          <div className="flex items-center gap-2 px-1">
             <span className="text-xs font-bold text-gray-900">Recipient</span>
             <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full pl-1 pr-3 py-1">
               <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-brand-600">
                 <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
               </div>
               <span className="text-xs font-bold text-brand-900">@{recipient}</span>
             </div>
             <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3 py-1">
                <span className="text-[10px] font-mono text-gray-500">0x127f...gs11</span>
             </div>
             <CopyIcon className="w-4 h-4 text-gray-400" />
          </div>

          {/* Receiving Section */}
          <div className="bg-brand-600 rounded-2xl p-4 text-white shadow-lg shadow-brand-500/20">
             <span className="text-[10px] font-bold opacity-60 uppercase block mb-0.5">THEY RECEIVE</span>
             <div className="text-3xl font-display font-bold leading-none">{receiveAmount}</div>
             <div className="text-[10px] font-bold opacity-60 mt-1">$0</div>
          </div>

          {/* Fees */}
          <div className="space-y-2 pt-1">
            <div className="flex justify-between items-center text-xs font-bold">
              <div className="flex items-center gap-1 text-gray-900">
                Fee <InfoIcon className="w-3 h-3 text-brand-600 fill-brand-600" />
              </div>
              <span className="text-gray-900">${fee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-xs font-bold">
              <div className="flex items-center gap-1 text-gray-900">
                Network cost <InfoIcon className="w-3 h-3 text-brand-600 fill-brand-600" />
              </div>
              <span className="text-gray-900">${networkCost.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="pt-2">
            <p className="text-[10px] text-gray-500 text-center font-medium italic mb-3">
              Silo is asking your wallet to approve this payment
            </p>
            <button 
              onClick={onConfirm}
              className="w-full py-3.5 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30 text-sm"
            >
              Confirm & send privately
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ReviewTransactionModal;