
import React, { useState } from 'react';
import { MapPin, Info, CheckCircle2, Search } from 'lucide-react';

export const OperationsParkingView: React.FC = () => {
  const [selectedSpot, setSelectedSpot] = useState<string | null>(null);
  const rows = ['A', 'B', 'C', 'D'];
  const columns = [1, 2, 3, 4, 5, 6, 7, 8];

  const yardData: Record<string, 'occupied' | 'empty' | 'reserved'> = {
    'A1': 'occupied', 'A2': 'occupied', 'B3': 'occupied', 'C5': 'occupied', 'D8': 'reserved'
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Yard Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Assign Stacking IDs for incoming cargo</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-[10px] font-bold uppercase">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div> <span>Occupied</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-[10px] font-bold uppercase">
            <div className="w-2 h-2 bg-emerald-400 rounded-full"></div> <span>Available</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="space-y-6">
            {rows.map(row => (
              <div key={row} className="flex items-center gap-6">
                <div className="w-8 h-8 flex items-center justify-center font-bold text-gray-400">{row}</div>
                <div className="flex-1 grid grid-cols-8 gap-3">
                  {columns.map(col => {
                    const id = `${row}${col}`;
                    const status = yardData[id] || 'empty';
                    return (
                      <button
                        key={id}
                        onClick={() => status === 'empty' && setSelectedSpot(id)}
                        className={`aspect-square rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-1 ${
                          selectedSpot === id 
                            ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 ring-4 ring-blue-500/10' 
                            : status === 'occupied' 
                              ? 'border-transparent bg-gray-100 dark:bg-gray-900 opacity-40 cursor-not-allowed'
                              : status === 'reserved'
                                ? 'border-amber-200 bg-amber-50 dark:bg-amber-900/20'
                                : 'border-emerald-100 bg-emerald-50/30 dark:bg-emerald-900/10 hover:border-emerald-400 dark:hover:border-emerald-600'
                        }`}
                      >
                        <span className="text-[10px] font-bold dark:text-gray-400">{id}</span>
                        {status === 'occupied' && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Parking Assignment</h3>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                <label className="text-[10px] font-bold text-gray-400 uppercase block mb-2">Item to Stack</label>
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  <input 
                    type="text" 
                    placeholder="Enter Container ID"
                    className="w-full pl-9 pr-3 py-2 bg-white dark:bg-gray-800 rounded-xl text-sm border-none shadow-sm dark:text-white"
                  />
                </div>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-blue-600 uppercase">Selected Slot</span>
                  <MapPin size={14} className="text-blue-600" />
                </div>
                <p className="text-2xl font-black text-blue-700 dark:text-blue-400">{selectedSpot || '--'}</p>
              </div>

              <button 
                disabled={!selectedSpot}
                className="w-full py-4 bg-blue-600 disabled:opacity-50 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={18} /> Confirm Stacking
              </button>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <h4 className="text-sm font-bold dark:text-white flex items-center gap-2 mb-4">
              <Info size={16} className="text-gray-400" /> Stacking Legend
            </h4>
            <div className="space-y-2 text-xs text-gray-500">
              <p>• Rows A-B: High Priority Imports</p>
              <p>• Rows C-D: Long Term / Transit</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
