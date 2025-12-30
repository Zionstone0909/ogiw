
import React from 'react';
import { FileCheck, Search, Activity, AlertCircle, ExternalLink } from 'lucide-react';

export const DocumentsSGDView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl text-emerald-600">
              <FileCheck size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold dark:text-white">SGD Tracker</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Single Goods Declaration Verification</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600">
            <Activity size={14} />
            <span className="text-xs font-bold uppercase">Linked to Customs Node</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
           {[
             { label: 'Assessed', count: 124, color: 'text-blue-500' },
             { label: 'Payment Confirmed', count: 82, color: 'text-emerald-500' },
             { label: 'Queries Pending', count: 8, color: 'text-amber-500' },
             { label: 'Rejected', count: 2, color: 'text-rose-500' }
           ].map((stat, i) => (
             <div key={i} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl text-center">
               <p className={`text-2xl font-black ${stat.color}`}>{stat.count}</p>
               <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">{stat.label}</p>
             </div>
           ))}
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 bg-gray-50 dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-700">
             <div className="w-10 h-10 bg-white dark:bg-gray-800 rounded-xl flex items-center justify-center text-blue-500 shadow-sm"><Search size={18} /></div>
             <input 
               type="text" 
               placeholder="Enter C-Number or Assessment Reference..."
               className="flex-1 bg-transparent border-none outline-none text-sm dark:text-white"
             />
             <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20">Fetch Data</button>
          </div>

          <div className="p-6 bg-amber-50 dark:bg-amber-900/10 rounded-3xl border border-amber-100 dark:border-amber-900/20 flex gap-4">
             <AlertCircle className="text-amber-500 flex-shrink-0" />
             <div>
               <h4 className="font-bold text-amber-700 dark:text-amber-400">Customs Query Detected</h4>
               <p className="text-sm text-amber-600 dark:text-amber-400 opacity-80 mb-2">Ref SGD-09281: Classification query for electronic components in Container TCLU-928.</p>
               <button className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-400 flex items-center gap-1 hover:underline">View Query Details <ExternalLink size={10} /></button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
