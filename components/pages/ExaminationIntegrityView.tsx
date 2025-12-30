
import React, { useState } from 'react';
import { ShieldCheck, Scan, AlertTriangle, Camera, RotateCcw } from 'lucide-react';

export const ExaminationIntegrityView: React.FC = () => {
  const [matchStatus, setMatchStatus] = useState<'pending' | 'match' | 'mismatch'>('pending');

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-rose-50 dark:bg-rose-900/20 rounded-2xl text-rose-600">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold dark:text-white">Seal Integrity Verification</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Examiner: Quality assurance and seal number comparison</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700">
              <label className="text-[10px] font-bold text-gray-400 uppercase block mb-2">Entry Seal Record</label>
              <p className="text-lg font-black dark:text-white font-mono">SL-2948-X02</p>
              <p className="text-xs text-gray-500 mt-1">Logged by Entry Clerk at Gate A</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Physical Seal Observed</label>
              <div className="relative group">
                <Scan className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500" size={18} />
                <input type="text" placeholder="Type or scan current seal..." className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl pl-12 p-4 text-sm dark:text-white ring-1 ring-gray-200 dark:ring-gray-700" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="aspect-video bg-gray-100 dark:bg-gray-900 rounded-3xl border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center gap-2 group hover:border-blue-500 cursor-pointer transition-all">
              <Camera size={32} className="text-gray-400 group-hover:text-blue-500" />
              <span className="text-xs font-bold text-gray-500 uppercase group-hover:text-blue-500">Capture Seal Photo</span>
            </div>

            {matchStatus === 'match' && (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100 dark:border-emerald-800 flex items-center gap-3">
                <ShieldCheck size={20} className="text-emerald-500" />
                <p className="text-sm font-bold text-emerald-600">Seal Verification Successful</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4 mt-10">
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all">Approve Seal Integrity</button>
          <button className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2">
            <AlertTriangle size={20} /> Report Discrepancy
          </button>
        </div>
      </div>
    </div>
  );
};
