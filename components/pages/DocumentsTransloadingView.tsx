
import React from 'react';
import { ArrowRightLeft, FileText, CheckCircle, Search, Download, ShieldCheck, Box } from 'lucide-react';

export const DocumentsTransloadingView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-10 border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12 relative">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-indigo-600 text-white rounded-[1.5rem] shadow-xl shadow-indigo-500/20">
              <ArrowRightLeft size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Transloading Permits</h2>
              <p className="text-sm text-gray-500">Cross-Border Transit (LOI & Indemnity Management)</p>
            </div>
          </div>
          <button className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-500/25 flex items-center gap-2 hover:bg-indigo-700 active:scale-95 transition-all">
            <FileText size={18} /> Generate New Permit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Authorized LOIs', val: '142', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
            { label: 'Pending Stamping', val: '12', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
            { label: 'Transit Trucks', val: '58', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
            { label: 'Expired Permits', val: '0', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20' }
          ].map((stat, i) => (
            <div key={i} className={`p-6 ${stat.bg} rounded-3xl border border-white/10`}>
              <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1">{stat.label}</p>
              <p className={`text-3xl font-black ${stat.color}`}>{stat.val}</p>
            </div>
          ))}
        </div>

        <div className="bg-gray-50/50 dark:bg-gray-900/30 rounded-[2rem] border border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="p-4 bg-white dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
             <div className="relative group max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500" size={18} />
                <input type="text" placeholder="Search Permit ID or Container..." className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-900 rounded-2xl text-sm border-none shadow-sm dark:text-white" />
             </div>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                <th className="px-8 py-5">Permit Reference</th>
                <th className="px-8 py-5">Source Item</th>
                <th className="px-8 py-5">Destination Truck</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {[1, 2, 3, 4].map(i => (
                <tr key={i} className="hover:bg-white dark:hover:bg-gray-800 transition-colors group">
                  <td className="px-8 py-5">
                    <span className="text-sm font-black text-gray-900 dark:text-white font-mono uppercase tracking-tighter">PRM-TNS-2024-0{i}8</span>
                  </td>
                  <td className="px-8 py-5 flex items-center gap-2">
                    <Box size={14} className="text-gray-400" />
                    <span className="text-xs font-bold text-gray-600 dark:text-gray-400">TCLU-928{i}4-X</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-bold">LND-29{i}4-GH</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-widest">
                      <ShieldCheck size={12} /> Authorized
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"><Download size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
