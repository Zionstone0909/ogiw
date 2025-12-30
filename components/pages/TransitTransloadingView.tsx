
import React, { useState } from 'react';
import { ArrowRightLeft, User, Truck, Shield, Box, FileCheck } from 'lucide-react';

export const TransitTransloadingView: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl text-indigo-600">
            <ArrowRightLeft size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold dark:text-white">Transloading Workflow</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Manage the moving of goods from arrival containers to transit trucks</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-700">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Box size={14} /> Source Item
              </h3>
              <input type="text" placeholder="Enter Arrival Item ID (e.g. TCLU-928)" className="w-full bg-white dark:bg-gray-800 border-none rounded-xl p-3 text-sm dark:text-white shadow-sm mb-4" />
              <div className="p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl border border-emerald-100 dark:border-emerald-900/20">
                <p className="text-[10px] text-emerald-600 font-bold uppercase">Status</p>
                <p className="text-xs font-bold dark:text-emerald-400">Examination Complete - Ready for Exit</p>
              </div>
            </div>

            <div className="p-6 bg-blue-50 dark:bg-blue-900/10 rounded-3xl border border-blue-100 dark:border-blue-900/20">
              <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Truck size={14} /> Target Transport ID
              </h3>
              <div className="space-y-4">
                <input type="text" placeholder="Transit Truck Plate No." className="w-full bg-white dark:bg-gray-800 border-none rounded-xl p-3 text-sm dark:text-white shadow-sm" />
                <input type="text" placeholder="New Driver ID / License" className="w-full bg-white dark:bg-gray-800 border-none rounded-xl p-3 text-sm dark:text-white shadow-sm" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-bold dark:text-white">Required Compliance Checks</h3>
            <div className="space-y-3">
              {[
                { label: 'Letter of Indemnity (LOI)', status: 'Verified' },
                { label: 'Agent Entry Permit', status: 'Issued' },
                { label: 'Transloading Permit Stamp', status: 'Pending' }
              ].map((c, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                  <span className="text-sm font-medium dark:text-gray-300">{c.label}</span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-lg ${c.status === 'Verified' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>{c.status}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 mt-8">
              <p className="text-xs text-gray-500 mb-6 leading-relaxed italic">"I hereby authorize the transloading of items from the original transport ID to the newly registered transit ID under God's guidance."</p>
              <button className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2">
                <FileCheck size={18} /> Execute Transloading Authorization
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
