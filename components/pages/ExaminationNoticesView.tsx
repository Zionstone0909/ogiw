
import React from 'react';
import { Bell, Info, AlertTriangle, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

export const ExaminationNoticesView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center gap-4">
        <div className="p-4 bg-blue-600 rounded-[1.5rem] text-white shadow-xl shadow-blue-500/20">
          <Bell size={28} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Terminal Command Center</h2>
          <p className="text-sm text-gray-500">Official Operational Bulletins & NCS Directives</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="p-8 bg-rose-50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-900/20 rounded-[2.5rem] flex gap-6 group hover:shadow-lg transition-all">
          <AlertTriangle className="text-rose-500 flex-shrink-0" size={36} />
          <div className="space-y-3">
            <span className="px-3 py-1 bg-rose-500 text-white text-[9px] font-black uppercase rounded-lg tracking-widest">Immediate Attention</span>
            <h3 className="text-xl font-black text-rose-800 dark:text-rose-400">New Seal Integrity Protocol (Bonded Cargo)</h3>
            <p className="text-sm text-rose-700 dark:text-rose-400/80 leading-relaxed">Effective immediately, all bonded cargo originating from international hubs must have their seal numbers verified against the master manifest *before* movement to the Exam Bay. Discrepancies must be logged in the integrity module.</p>
            <div className="flex items-center gap-4 pt-2">
              <p className="text-[10px] font-bold text-rose-500/60 flex items-center gap-1 uppercase tracking-widest">
                <Calendar size={12} /> May 12, 2024
              </p>
              <p className="text-[10px] font-bold text-rose-500/60 flex items-center gap-1 uppercase tracking-widest">
                <ShieldCheck size={12} /> Station Manager
              </p>
            </div>
          </div>
        </div>

        {[1, 2].map(i => (
          <div key={i} className="p-8 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-[2.5rem] flex gap-6 group hover:border-blue-500 transition-all cursor-pointer shadow-sm">
            <Info className="text-blue-500 flex-shrink-0" size={36} />
            <div className="space-y-3 flex-1">
              <h3 className="text-xl font-black text-gray-900 dark:text-white">Updated Transit Documentation Flow (ETLS)</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">Please note that all ECOWAS Trade Liberalization Scheme (ETLS) shipments now require a triple-stamp process involving Documentation, Customs, and Gate Leads.</p>
              <div className="flex items-center justify-between pt-4">
                <p className="text-[10px] font-bold text-gray-400 flex items-center gap-1 uppercase tracking-widest">
                  <Calendar size={12} /> May {12 - i}, 2024
                </p>
                <button className="text-[10px] font-black uppercase text-blue-600 flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                  Read Directive <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
