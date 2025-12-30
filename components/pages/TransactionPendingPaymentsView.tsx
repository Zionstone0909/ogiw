
import React from 'react';
import { AlertCircle, CreditCard, Clock, Search, ArrowRight, Wallet } from 'lucide-react';

export const TransactionPendingPaymentsView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Outstanding Settlements</h2>
          <p className="text-sm text-gray-500">Consignments awaiting Terminal Handling Charges (THC) or Storage fees</p>
        </div>
        <div className="p-4 bg-rose-50 dark:bg-rose-900/20 rounded-[1.5rem] border border-rose-100 dark:border-rose-900/30 flex items-center gap-4">
           <div className="w-12 h-12 bg-rose-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-rose-500/30">
             <Wallet size={24} />
           </div>
           <div>
             <p className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Global Outstanding</p>
             <p className="text-xl font-black text-rose-700 dark:text-rose-400">₦2,840,500.00</p>
           </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 dark:border-gray-700 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative group w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500" size={18} />
            <input type="text" placeholder="Filter by Terminal Reference..." className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-900 rounded-[1.5rem] text-sm dark:text-white outline-none" />
          </div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Auto-Refreshes every 60s</p>
        </div>

        <div className="divide-y divide-gray-50 dark:divide-gray-800">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-gray-50/50 dark:hover:bg-gray-900/20 transition-all group">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-[1.5rem] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Clock size={32} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-lg font-black text-gray-900 dark:text-white font-mono tracking-tighter">MSCU-1120{i}-5</p>
                    <span className="text-[10px] font-black px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 rounded-md uppercase">40ft HC</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-bold tracking-tight">Arrived {i * 3} Days Ago • Stacking Row B-{i}</p>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Debt Accumulation</p>
                  <p className="text-2xl font-black text-rose-600">₦{(85000 + (i * 18000)).toLocaleString()}</p>
                </div>
                <button className="px-8 py-4 bg-gray-900 dark:bg-white dark:text-gray-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-black dark:hover:bg-gray-100 active:scale-95 transition-all flex items-center gap-2">
                  Bill Agent <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
