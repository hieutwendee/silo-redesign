import React from 'react';
import type { Token } from '../types';

interface TokenSelectModalProps {
  isOpen: boolean;
  onClose: () => void;
  tokens: Token[];
  onSelect: (token: Token) => void;
}

const TokenSelectModal: React.FC<TokenSelectModalProps> = ({ isOpen, onClose, tokens, onSelect }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-brand-900/20 backdrop-blur-sm transition-all"
        onClick={onClose}
      />
      
      {/* Modal Content - High Opacity Glass */}
      <div className="relative w-full max-w-sm bg-white/80 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white/60 overflow-hidden animate-in fade-in zoom-in-95 duration-200 ring-1 ring-white/30">
        <div className="p-6 border-b border-gray-100/50">
          <h3 className="text-lg font-bold text-brand-900">Select Token</h3>
        </div>
        
        <div className="max-h-80 overflow-y-auto p-2">
          {tokens.map((token) => (
            <button
              key={token.id}
              onClick={() => {
                onSelect(token);
                onClose();
              }}
              className="w-full flex items-center justify-between p-3 hover:bg-white/50 hover:shadow-sm rounded-2xl transition-all group border border-transparent hover:border-white/50"
            >
              <div className="flex items-center gap-3">
                <img src={token.iconUrl} alt={token.name} className="w-10 h-10 rounded-full bg-white shadow-sm" />
                <div className="text-left">
                  <div className="font-bold text-gray-900">{token.symbol}</div>
                  <div className="text-xs text-gray-500">{token.name}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-gray-900">
                  {token.balance.toLocaleString()}
                </div>
                <div className="text-xs text-gray-400 group-hover:text-brand-600">
                  ${(token.balance * token.price).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TokenSelectModal;