
import React, { useState } from 'react';
import { Calculator, CreditCard, Clock, AlertCircle, TrendingUp, Info } from 'lucide-react';

export const TransactionPaymentView: React.FC = () => {
  const [tradeType, setTradeType] = useState<'Import' | 'Transit'>('Import');
  const [days, setDays] = useState(5);
  const [itemSize, setItemSize] = useState<'20ft' | '40ft' | 'SUV' | 'Sedan'>('20ft');

  const freeDays = tradeType === 'Import' ? 3 : 4;
  const overtimeDays = Math.max(0, days - freeDays);
  
  const baseRates = { '20ft': 80000, '40ft': 120000, 'SUV': 25000, 'Sedan': 15000 };
  const storageRates = { R1: 5000, R2: 10000, R3: 25000 };
  
  const storageFee = overtimeDays * storageRates.R1;
  const subtotal = baseRates[itemSize] + storageFee;
  const vat = subtotal * 0.075;
  const total = subtotal + vat;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl text-emerald-600">
                <Calculator size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold dark:text-white">Cashier Interface</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Calculate THC, Demurrage, and Regulatory Fees</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Trade Context</label>
                <div className="flex gap-2 p-1 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                  {(['Import', 'Transit'] as const).map(t => (
                    <button key={t} onClick={() => setTradeType(t)} className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${tradeType === t ? 'bg-white dark:bg-gray-800 shadow-sm text-blue-600' : 'text-gray-500'}`}>{t}</button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Item Category</label>
                <select value={itemSize} onChange={(e:any) => setItemSize(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-3 text-sm dark:text-white ring-1 ring-gray-100 dark:ring-gray-700">
                  <option value="20ft">20ft Container</option>
                  <option value="40ft">40ft Container</option>
                  <option value="SUV">Vehicle (SUV/Truck)</option>
                  <option value="Sedan">Vehicle (Saloon)</option>
                </select>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-gray-400 uppercase">Days in Terminal</label>
                <span className="text-sm font-black text-blue-600">{days} Days</span>
              </div>
              <input type="range" min="1" max="60" value={days} onChange={e => setDays(parseInt(e.target.value))} className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600" />
              <div className="flex justify-between text-[10px] font-bold text-gray-400">
                <span>Free Period: {freeDays} Days</span>
                <span className={overtimeDays > 0 ? 'text-rose-500' : 'text-emerald-500'}>{overtimeDays > 0 ? `Overtime: ${overtimeDays} Days` : 'Within Free Period'}</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
             <h3 className="font-bold dark:text-white mb-6 flex items-center gap-2"><Info size={18} className="text-blue-500" /> Storage Logic Breakdown</h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">R1 (Days 1-5)</p>
                  <p className="text-sm font-bold dark:text-white">₦5,000/day</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">R2 (Days 6-10)</p>
                  <p className="text-sm font-bold dark:text-white">₦10,000/day</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">R3 (After 10)</p>
                  <p className="text-sm font-bold dark:text-white">₦25,000/day</p>
                </div>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-500/20 sticky top-8">
            <h3 className="text-lg font-bold mb-8 flex items-center gap-2"><TrendingUp size={20} /> Settlement Detail</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center opacity-80">
                <span>Terminal Handling (THC)</span>
                <span>₦{baseRates[itemSize].toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center opacity-80">
                <span>Demurrage ({overtimeDays} days)</span>
                <span>₦{storageFee.toLocaleString()}</span>
              </div>
              <div className="h-px bg-white/20 my-4"></div>
              <div className="flex justify-between items-center opacity-80">
                <span>VAT (7.5%)</span>
                <span>₦{vat.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-2xl font-black mt-8">
                <span>Total Due</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
            </div>
            <button className="w-full mt-10 py-4 bg-white text-blue-600 font-bold rounded-2xl shadow-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
              <CreditCard size={18} /> Confirm Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
