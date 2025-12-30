
import React from 'react';
import { Truck, CheckCircle, Lock, Unlock, FileText, Printer } from 'lucide-react';

export const DocumentsTDOView: React.FC = () => {
  const items = [
    { id: 'TCLU-9283-0', status: 'PAID', tdo: 'TDO-0921-A', trade: 'Import' },
    { id: 'MSCU-1123-5', status: 'UNPAID', tdo: 'TDO-0922-B', trade: 'Transit' },
    { id: 'OOLU-4412-9', status: 'PAID', tdo: 'TDO-0923-C', trade: 'ETLS' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-2xl text-amber-600">
              <FileText size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold dark:text-white">Terminal Delivery Order (TDO)</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Exit Clerk: Final gate clearance and release verification</p>
            </div>
          </div>
          <button className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-gray-400 hover:text-blue-600 transition-colors">
            <Printer size={20} />
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item, i) => (
            <div key={i} className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.status === 'PAID' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                  {item.status === 'PAID' ? <Unlock size={24} /> : <Lock size={24} />}
                </div>
                <div>
                  <p className="text-sm font-black dark:text-white font-mono">{item.id}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">{item.tdo} • {item.trade}</p>
                </div>
              </div>

              <div className="flex items-center gap-8">
                 <div className="text-right">
                    <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Financial State</p>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full ${item.status === 'PAID' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'}`}>{item.status}</span>
                 </div>
                 {item.status === 'PAID' ? (
                   <button className="px-6 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-2">
                     <CheckCircle size={14} /> Stamp Exit Transloaded
                   </button>
                 ) : (
                   <button disabled className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-400 rounded-xl text-xs font-bold cursor-not-allowed">Locked (Unpaid)</button>
                 )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-900/10 rounded-3xl border border-blue-100 dark:border-blue-900/20">
           <h4 className="font-bold text-blue-700 dark:text-blue-400 text-sm mb-2 flex items-center gap-2">
             <Truck size={16} /> Exit Slip Protocol
           </h4>
           <p className="text-xs text-blue-600 dark:text-blue-400 opacity-80">
             Ensure the Transport ID (Truck Plate) matches the original capture records. If the item was transloaded, verify the new Driver ID matches the Transloading Authorization before issuing the final Exit Slip.
           </p>
        </div>
      </div>
    </div>
  );
};
