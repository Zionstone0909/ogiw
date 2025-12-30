
import React from 'react';
import { Anchor, Truck, MapPin, Package, FileCheck } from 'lucide-react';

export const DocumentsBillOfLadingView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl text-blue-600">
              <Anchor size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold dark:text-white">Bill of Lading Details</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Manifest and shipping line data master</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Shipping Line</label>
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm font-bold dark:text-white">MAERSK LOGISTICS</div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Master B/L Number</label>
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm font-bold dark:text-white">MSKU-0928-1120</div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Port of Discharge</label>
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm font-bold dark:text-white flex items-center gap-2"><MapPin size={14} className="text-rose-500"/> Lagos Port, NG</div>
                </div>
             </div>
             
             <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Vessel Name</label>
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm font-bold dark:text-white">BLUE OCEAN STAR</div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Voyage Number</label>
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm font-bold dark:text-white">V-0092-A</div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Consignee</label>
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-sm font-bold dark:text-white">GLOBAL TRADING CO.</div>
                </div>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-8 text-white shadow-xl">
             <div className="flex items-center gap-3 mb-6">
                <Package size={20} />
                <h3 className="font-bold">Cargo Summary</h3>
             </div>
             <div className="space-y-4 text-sm">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="opacity-70">Total Containers</span>
                  <span className="font-bold">12 x 40ft HC</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="opacity-70">Gross Weight</span>
                  <span className="font-bold">248,500 KG</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">B/L Type</span>
                  <span className="font-bold">Sea Waybill</span>
                </div>
             </div>
             <button className="w-full mt-8 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl font-bold text-sm hover:bg-white/30 transition-all flex items-center justify-center gap-2">
               <FileCheck size={18} /> Validate Manifest
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};
