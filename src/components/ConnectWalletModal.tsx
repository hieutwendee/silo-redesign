import React, { useState } from 'react';
import { CloseIcon, SuiLogo, EthLogo } from './Icons';

interface ConnectWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WALLET_OPTIONS = [
  { id: 'sui-wallet', name: 'SUI WALLET', type: 'SUI', icon: <SuiLogo className="w-6 h-6 text-white" />, color: 'bg-sky-400' },
  { id: 'slush', name: '.SLUSH', type: 'SUI', subItem: true },
  { id: 'suiet', name: '.SUIET', type: 'SUI', subItem: true },
  { id: 'other-sui', name: '.OTHER SUI WALLETS', type: 'SUI', subItem: true },
  { id: 'eth-wallets', name: 'ETHEREUM WALLETS', type: 'ETH', icon: <EthLogo className="w-6 h-6 text-white" />, color: 'bg-orange-400' },
  { id: 'metamask', name: '.METAMASK', type: 'ETH', subItem: true },
  { id: 'rabby', name: '.RABBY', type: 'ETH', subItem: true },
];

const ConnectWalletModal: React.FC<ConnectWalletModalProps> = ({ isOpen, onClose }) => {
  const [selectedWalletId, setSelectedWalletId] = useState('sui-wallet');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-brand-900/40 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-300 min-h-[500px]">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-brand-900/40 hover:text-brand-900 transition-colors"
        >
          <CloseIcon className="w-6 h-6" />
        </button>

        {/* Sidebar - Wallet Selection */}
        <div className="w-full md:w-1/3 bg-indigo-50/50 p-6 border-r border-indigo-100 flex flex-col">
          <h2 className="text-sm font-bold text-brand-600 mb-6 tracking-wide uppercase">Connect a Wallet</h2>
          
          <div className="space-y-2 flex-1 overflow-y-auto scrollbar-hide pr-2">
            {WALLET_OPTIONS.map((wallet) => (
              <button
                key={wallet.id}
                onClick={() => setSelectedWalletId(wallet.id)}
                className={`
                  w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold uppercase text-sm tracking-wide
                  ${selectedWalletId === wallet.id 
                    ? 'bg-white shadow-md text-brand-900 scale-105' 
                    : 'text-brand-900/50 hover:bg-white/50 hover:text-brand-900/70'
                  }
                  ${wallet.subItem ? 'pl-8 text-xs' : ''}
                `}
              >
                {wallet.icon && (
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-sm ${wallet.color}`}>
                    {wallet.icon}
                  </div>
                )}
                {wallet.name}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content - Instructions */}
        <div className="w-full md:w-2/3 p-8 md:p-12 flex flex-col justify-center relative">
          
          <div className="max-w-md mx-auto w-full animate-in slide-in-from-right-8 duration-500 fade-in key-{selectedWalletId}">
            <h2 className="text-3xl font-display font-bold text-brand-600 mb-8 uppercase tracking-tight">
              Get Started with {selectedWalletId.includes('eth') ? 'Ethereum' : 'Sui'}
            </h2>

            <div className="space-y-8">
              <div className="relative pl-6 border-l-2 border-brand-100">
                 <h3 className="text-sm font-bold text-brand-600 uppercase mb-1">Install the Wallet Extension</h3>
                 <p className="text-xs font-medium text-brand-900/60 leading-relaxed">
                   We recommend pinning the wallet to your taskbar for quicker access and better security monitoring.
                 </p>
              </div>

              <div className="relative pl-6 border-l-2 border-brand-100">
                 <h3 className="text-sm font-bold text-brand-600 uppercase mb-1">Create or Import a Wallet</h3>
                 <p className="text-xs font-medium text-brand-900/60 leading-relaxed">
                   Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.
                 </p>
              </div>

              <div className="relative pl-6 border-l-2 border-brand-100">
                 <h3 className="text-sm font-bold text-brand-600 uppercase mb-1">Refresh your Browser</h3>
                 <p className="text-xs font-medium text-brand-900/60 leading-relaxed">
                   Once you set up your wallet, refresh this browser window to load up the extension and connect.
                 </p>
              </div>
            </div>

            <button className="mt-12 w-full py-4 bg-brand-600 text-white font-bold rounded-full hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30 uppercase text-sm tracking-widest">
              Install Wallet Extension
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ConnectWalletModal;