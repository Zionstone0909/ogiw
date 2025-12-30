
import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Package, 
  Search, 
  ArrowUpRight, 
  ArrowDownRight,
  Truck,
  RotateCcw,
  Zap
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '08:00', throughput: 45 },
  { name: '10:00', throughput: 82 },
  { name: '12:00', throughput: 115 },
  { name: '14:00', throughput: 95 },
  { name: '16:00', throughput: 130 },
  { name: '18:00', throughput: 88 },
  { name: '20:00', throughput: 62 },
];

const StatCard = ({ title, value, change, icon: Icon, trend, color }: any) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="text-white" size={24} />
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}
      </div>
    </div>
    <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
  </div>
);

export const DashboardHome: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Command Center</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Real-time Terminal Operations Performance</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-xl border border-blue-100 dark:border-blue-800">
          <Zap size={16} className="text-blue-600" />
          <span className="text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">Live System Feed</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Items in Terminal" value="2,482" change="+14" icon={Package} trend="up" color="bg-blue-600" />
        <StatCard title="Pending Exam" value="56" change="-5" icon={Search} trend="down" color="bg-indigo-600" />
        <StatCard title="Today's Revenue" value="₦4.2M" change="+12.5%" icon={TrendingUp} trend="up" color="bg-emerald-600" />
        <StatCard title="Transloading" value="12" change="+2" icon={RotateCcw} trend="up" color="bg-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-8">Throughput Velocity (Hourly)</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorVel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="throughput" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorVel)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Active Resources</h2>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users size={18} className="text-blue-500" />
                <span className="text-sm font-medium dark:text-gray-300">Enforcement Officers</span>
              </div>
              <span className="text-sm font-bold dark:text-white">18/20</span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full w-[90%]"></div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Truck size={18} className="text-amber-500" />
                <span className="text-sm font-medium dark:text-gray-300">Terminal Tractors</span>
              </div>
              <span className="text-sm font-bold dark:text-white">5/8</span>
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full w-[62%]"></div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700">
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Gate Status</h4>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-sm font-bold text-emerald-600">Gate A: Processing</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 rounded-full bg-amber-500"></div>
              <span className="text-sm font-bold text-amber-600">Gate B: Congested</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
