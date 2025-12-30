
import React from 'react';
import { FileText, Download, ShieldCheck, Globe, Search } from 'lucide-react';

export const DocumentsCCVOView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl text-indigo-600">
              <FileText size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold dark:text-white">CCVO Management</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Combined Certificate of Value and Origin Portal</p>
            </div>
          </div>
          <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/20 flex items-center gap-2">
            <Download size={18} /> Download Template
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase text-gray-400 tracking-widest">Verification Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Exporter Country</p>
                <div className="flex items-center gap-2 dark:text-white font-bold text-sm">
                  <Globe size={14} className="text-blue-500" /> Germany (DE)
                </div>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Auth Status</p>
                <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
                  <ShieldCheck size={14} /> Certified Original
                </div>
              </div>
            </div>
            
            <div className="p-6 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl flex flex-col items-center justify-center space-y-4 py-12">
               <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center text-indigo-400">
                 <FileText size={24} />
               </div>
               <div className="text-center">
                 <p className="text-sm font-bold dark:text-white">Upload Scanned CCVO</p>
                 <p className="text-xs text-gray-400">PDF, PNG, JPG (Max 10MB)</p>
               </div>
               <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl text-xs font-bold dark:text-gray-300">Choose File</button>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-3xl p-6">
             <h3 className="text-sm font-bold uppercase text-gray-400 tracking-widest mb-4">Live Ledger</h3>
             <div className="space-y-3">
               {[1, 2, 3, 4].map(i => (
                 <div key={i} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-[10px] font-bold">#0{i}</div>
                      <div>
                        <p className="text-xs font-bold dark:text-white">REF-CCVO-928{i}</p>
                        <p className="text-[10px] text-gray-400">Verified by Admin • Today</p>
                      </div>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-blue-600"><Search size={14} /></button>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
