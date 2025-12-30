
import React from 'react';
import { CreditCard, TrendingUp, ArrowUpRight, ArrowDownRight, DollarSign, PieChart } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
  { name: 'Mon', revenue: 420000 },
  { name: 'Tue', revenue: 380000 },
  { name: 'Wed', revenue: 510000 },
  { name: 'Thu', revenue: 460000 },
  { name: 'Fri', revenue: 620000 },
  { name: 'Sat', revenue: 290000 },
  { name: 'Sun', revenue: 150000 },
];

export const FinanceView: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white">Terminal Revenue Center</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Master revenue tracking and debt management for Only God Is Wise Nig Ltd</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Total Liquidity</p>
            <p className="text-sm font-black text-emerald-600">₦14,290,000.00</p>
          </div>
          <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
            <TrendingUp size={20} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm">
          <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-8 flex items-center gap-2">
            <PieChart size={16} /> Weekly Revenue Performance
          </h3>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fontWeight: 'bold', fill: '#94a3b8'}} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 10, fontWeight: 'bold', fill: '#94a3b8'}} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#10b981" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Urgent Collections</h4>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-transparent hover:border-blue-100 dark:hover:border-blue-900/30 transition-all cursor-pointer">
                  <div>
                    <p className="text-xs font-bold dark:text-white">TCLU-9283{i}-X</p>
                    <p className="text-[10px] text-gray-400 font-medium">8 Days Overtime • THC Due</p>
                  </div>
                  <span className="text-xs font-black text-rose-500">₦{(45000 * i).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-600 p-8 rounded-[2rem] text-white shadow-xl shadow-blue-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative">
              <div className="flex justify-between items-start mb-6">
                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                  <DollarSign size={20} />
                </div>
                <span className="text-[10px] font-black uppercase bg-white/10 px-3 py-1 rounded-lg backdrop-blur-md">Collections</span>
              </div>
              <p className="text-xs opacity-80 mb-1 font-medium">Today's Total</p>
              <h2 className="text-2xl font-black tracking-tight">₦842,500.00</h2>
              <button className="w-full mt-6 py-4 bg-white text-blue-600 text-xs font-black rounded-2xl hover:bg-blue-50 transition-all active:scale-95 shadow-lg">
                View Transaction Logs
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
