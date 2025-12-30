
import React, { useState } from 'react';
import { Calculator, FileText, Download, Zap } from 'lucide-react';

export const DocumentsInvoiceView: React.FC = () => {
  const [calc, setCalc] = useState({
    type: '20ft Container',
    qty: 1,
    baseRate: 80000,
    security: 5000,
    vat: 0.075
  });

  const getRate = (type: string) => {
    if (type.includes('20ft')) return 80000;
    if (type.includes('40ft')) return 120000;
    if (type.includes('SUV')) return 25000;
    if (type.includes('Saloon')) return 15000;
    return 0;
  };

  const currentRate = getRate(calc.type);
  const subtotal = currentRate * calc.qty + calc.security;
  const vatAmount = subtotal * calc.vat;
  const total = subtotal + vatAmount;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-2xl">
              <Calculator className="text-amber-600 dark:text-amber-400" size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">THC Invoice Generator</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Cargo Category</label>
              <select 
                className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 text-sm dark:text-white"
                value={calc.type}
                onChange={(e) => setCalc({...calc, type: e.target.value})}
              >
                <option>20ft Container</option>
                <option>40ft HC Container</option>
                <option>Vehicle (SUV/Truck)</option>
                <option>Vehicle (Saloon Car)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Quantity</label>
              <input 
                type="number" 
                value={calc.qty}
                onChange={(e) => setCalc({...calc, qty: Number(e.target.value)})}
                className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 text-sm dark:text-white"
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 dark:border-gray-700">
            <h3 className="font-bold text-gray-900 dark:text-white">Recent Invoices</h3>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50">
                <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase">Inv No</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase">Item</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
              {[1, 2, 3].map(i => (
                <tr key={i}>
                  <td className="px-6 py-4 text-sm font-mono text-blue-600">THC-002{i}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">20ft Container</td>
                  <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">₦86,000.00</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full">PAID</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-500/20">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Zap size={20} />
            Pricing Summary
          </h3>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between items-center opacity-80">
              <span>Base Rate (Terminal Handling)</span>
              <span>₦{currentRate.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center opacity-80">
              <span>Security & Facility Fee</span>
              <span>₦{calc.security.toLocaleString()}</span>
            </div>
            <div className="h-px bg-white/20 my-4"></div>
            <div className="flex justify-between items-center opacity-80">
              <span>Subtotal</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center opacity-80">
              <span>VAT (7.5%)</span>
              <span>₦{vatAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-xl font-bold mt-6">
              <span>Total Payable</span>
              <span>₦{total.toLocaleString()}</span>
            </div>
          </div>
          <button className="w-full mt-8 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-blue-50 transition-colors shadow-lg shadow-black/10">
            Process Payment
          </button>
        </div>

        <button className="w-full py-4 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 text-gray-400 font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all">
          <Download size={18} />
          Download Proforma
        </button>
      </div>
    </div>
  );
};
