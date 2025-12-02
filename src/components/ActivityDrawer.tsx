import React from 'react';
import type { User, Transaction } from '../types';
import { ArrowLeft, ArrowRight, DocumentIcon, TetherIcon, CloseIcon } from './Icons';

interface ActivityDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
}

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx1',
    type: 'CONFIRMED',
    title: 'Transaction Confirmed',
    subtitle: '0X0000...0000',
    date: '5M',
    icon: <DocumentIcon className="w-5 h-5 text-teal-600" />
  },
  {
    id: 'tx2',
    type: 'SENT',
    title: 'Sent',
    subtitle: 'TO 0X12DD...4B35',
    amount: '3,126.93',
    tokenSymbol: 'USDT',
    date: 'SEP 29',
    icon: <TetherIcon className="w-8 h-8" />
  },
  {
    id: 'tx3',
    type: 'RECEIVED',
    title: 'Received',
    subtitle: 'FROM 0X663D...C251',
    amount: '3,126.93',
    tokenSymbol: 'USDT',
    date: 'SEP 29',
    icon: <TetherIcon className="w-8 h-8" />
  }
];

const ActivityDrawer: React.FC<ActivityDrawerProps> = ({ isOpen, onClose, user }) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div 
        className={`
          fixed inset-y-0 right-0 z-[70] w-full max-w-[400px] bg-white shadow-2xl transform transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="h-full flex flex-col p-6 overflow-y-auto">
          
          {/* Header / Profile */}
          <div className="flex flex-col items-center mb-8 relative">
            <button onClick={onClose} className="absolute top-0 right-0 p-2 hover:bg-gray-100 rounded-full">
              <CloseIcon className="w-6 h-6 text-gray-400" />
            </button>
            
            <div className="w-20 h-20 rounded-full p-1 border-2 border-brand-500 mb-3">
               <img src={user.avatarUrl} alt={user.handle} className="w-full h-full rounded-full object-cover" />
            </div>
            <div className="text-sm font-bold text-gray-900 mb-1">{user.address.substring(0, 6)}...{user.address.slice(-4)}</div>
            
            <div className="text-4xl font-display font-bold text-brand-600 mb-1">$216.03</div>
            <div className="text-xs font-bold text-green-500 flex items-center gap-1">
              ▲ $2.31 (1.08%)
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-4">
            <button className="flex-1 bg-brand-600 rounded-xl p-4 flex flex-col items-center justify-center gap-2 group hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20">
              <ArrowRight className="w-8 h-8 text-white group-hover:translate-x-1 transition-transform" />
              <span className="text-white font-bold text-sm tracking-wide">SEND</span>
            </button>
            <button className="flex-1 bg-brand-600 rounded-xl p-4 flex flex-col items-center justify-center gap-2 group hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/20">
              <ArrowLeft className="w-8 h-8 text-white group-hover:-translate-x-1 transition-transform" />
              <span className="text-white font-bold text-sm tracking-wide">RECEIVE</span>
            </button>
          </div>

          <button className="w-full py-3 bg-brand-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider mb-10 hover:bg-brand-700 transition-colors shadow-md">
            View Portfolio
          </button>

          {/* Activity List */}
          <div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Recent Activity</h3>
            
            <div className="space-y-6">
              {MOCK_TRANSACTIONS.map((tx) => (
                <div key={tx.id} className="flex items-start gap-3 group cursor-pointer">
                  {/* Icon Container */}
                  <div className="shrink-0 relative">
                     {tx.type === 'CONFIRMED' ? (
                       <div className="w-10 h-10 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center">
                         {tx.icon}
                       </div>
                     ) : (
                       <div className="relative">
                         {tx.icon}
                         {/* Small indicator arrow */}
                         <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border border-white flex items-center justify-center ${tx.type === 'SENT' ? 'bg-gray-400' : 'bg-brand-500'}`}>
                           {tx.type === 'SENT' 
                             ? <ArrowRight className="w-2.5 h-2.5 text-white -rotate-45" /> 
                             : <ArrowLeft className="w-2.5 h-2.5 text-white rotate-45" />
                           }
                         </div>
                       </div>
                     )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-sm text-gray-900 group-hover:text-brand-600 transition-colors">
                        {tx.type === 'SENT' ? 'Sent' : tx.type === 'RECEIVED' ? 'Received' : tx.title}
                      </h4>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">{tx.date}</span>
                    </div>
                    
                    {tx.amount && (
                      <div className="text-xs font-bold text-gray-900">
                        {tx.amount} {tx.tokenSymbol}
                      </div>
                    )}
                    
                    <div className="text-[10px] font-medium text-gray-400 truncate uppercase mt-0.5">
                      {tx.type === 'SENT' ? `TO ${tx.subtitle.replace('TO ', '')}` : 
                       tx.type === 'RECEIVED' ? `FROM ${tx.subtitle.replace('FROM ', '')}` : 
                       tx.subtitle}
                    </div>
                  </div>
                </div>
              ))}
              
              <button className="text-[10px] font-bold text-gray-400 uppercase hover:text-brand-600 transition-colors">
                View More
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default ActivityDrawer;
