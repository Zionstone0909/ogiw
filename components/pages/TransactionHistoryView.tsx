
import React from 'react';
import { History, Search, Download, CheckCircle, FileText, Filter } from 'lucide-react';

export const TransactionHistoryView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Audit Ledger</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Historical record of all terminal handling and demurrage settlements</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 text-xs font-black uppercase tracking-widest text-gray-600 dark:text-gray-300 hover:bg-gray-200 transition-all">
            <Download size={16} /> Export CSV
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gray-100 dark:bg-gray-800 text-xs font-black uppercase tracking-widest text-gray-600 dark:text-gray-300 hover:bg-gray-200 transition-all">
            <Filter size={16} /> Filters
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-gray-50 dark:border-gray-700">
           <div className="relative group max-w-lg">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500" size={18} />
             <input type="text" placeholder="Search by Receipt Number, Agent Name or Container ID..." className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-900 rounded-[1.5rem] text-sm dark:text-white outline-none ring-1 ring-transparent focus:ring-blue-500/20 transition-all" />
           </div>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50/50 dark:bg-gray-900/50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <th className="px-8 py-5">Receipt Reference</th>
              <th className="px-8 py-5">Consignment ID</th>
              <th className="px-8 py-5">Licensed Agent</th>
              <th className="px-8 py-5">Settled Amount</th>
              <th className="px-8 py-5">Payment Date</th>
              <th className="px-8 py-5 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <tr key={i} className="text-sm hover:bg-gray-50/50 dark:hover:bg-gray-900/20 transition-colors group">
                <td className="px-8 py-5">
                  <span className="font-mono font-black text-blue-600 dark:text-blue-400">TRX-2024-00{i}</span>
                </td>
                <td className="px-8 py-5 font-bold text-gray-700 dark:text-white">MAEU-882{i}1-0</td>
                <td className="px-8 py-5">
                  <p className="font-medium text-gray-800 dark:text-gray-200">Consolidated Shipping Ltd</p>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">NCS License: AG-2910</p>
                </td>
                <td className="px-8 py-5 font-black text-gray-900 dark:text-white">₦{(120000 + (i * 1500)).toLocaleString()}.00</td>
                <td className="px-8 py-5">
                  <p className="text-xs text-gray-600 dark:text-gray-400 font-bold">May {i + 10}, 2024</p>
                  <p className="text-[10px] text-gray-400">Processed by Accounting</p>
                </td>
                <td className="px-8 py-5 text-right">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-widest">
                    <CheckCircle size={10} /> Cleared
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
