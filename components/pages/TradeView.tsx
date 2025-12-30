
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  Edit2,
  Trash2
} from 'lucide-react';
import { TradeFormView } from './TradeFormView';

interface TradeViewProps {
  type: string;
}

export const TradeView: React.FC<TradeViewProps> = ({ type }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  
  // Mock data generation based on type
  const columns = [
    { key: 'id', label: 'Reference ID' },
    { key: 'date', label: 'Date Created' },
    { key: 'owner', label: 'Registered By' },
    { key: 'status', label: 'Current Status' },
    { key: 'val', label: 'Valuation' },
  ];

  const data = Array.from({ length: 12 }).map((_, i) => ({
    id: `${type.substring(0, 3).toUpperCase()}-${1000 + i}`,
    date: new Date(Date.now() - i * 86400000).toLocaleDateString(),
    owner: i % 2 === 0 ? 'John Doe' : 'Jane Smith',
    status: i % 3 === 0 ? 'Approved' : i % 3 === 1 ? 'Pending' : 'Under Review',
    val: `$${(Math.random() * 10000).toFixed(2)}`
  }));

  const breadcrumbs = type.split('/').map(s => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' '));

  if (showForm) {
    return <TradeFormView category={type} onCancel={() => setShowForm(false)} />;
  }

  return (
    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white capitalize">{breadcrumbs[breadcrumbs.length - 1]}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and track all {type.replace('/', ' ')} entries</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
            <Download size={18} />
            Export CSV
          </button>
          <button 
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-500/20 transition-all active:scale-95"
          >
            <Plus size={18} />
            New Entry
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-50 dark:border-gray-700 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Filter by ID or Name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border-none outline-none text-sm rounded-2xl text-gray-700 dark:text-gray-200"
            />
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-900 text-sm font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
              <Filter size={18} />
              Filters
            </button>
            <div className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-900 text-sm font-bold text-gray-600 dark:text-gray-400">
               <span className="text-[10px] uppercase font-bold tracking-wider">Sort:</span>
               <span>Newest</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50">
                <th className="px-6 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  <input type="checkbox" className="rounded-md" />
                </th>
                {columns.map(col => (
                  <th key={col.key} className="px-6 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    {col.label}
                  </th>
                ))}
                <th className="px-6 py-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
              {data.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/20 transition-colors group">
                  <td className="px-6 py-4">
                    <input type="checkbox" className="rounded-md" />
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-md">
                      {row.id}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{row.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-[10px] font-bold text-gray-500">
                        {row.owner.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{row.owner}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      row.status === 'Approved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                      row.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                      'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        row.status === 'Approved' ? 'bg-emerald-500' :
                        row.status === 'Pending' ? 'bg-amber-500' :
                        'bg-blue-500'
                      }`} />
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">{row.val}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg transition-all">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-gray-50 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
            Showing <span className="text-gray-900 dark:text-white font-bold">1 to 10</span> of <span className="text-gray-900 dark:text-white font-bold">124</span> results
          </p>
          
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-xl border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-400 disabled:opacity-30" disabled>
              <ChevronLeft size={18} />
            </button>
            {[1, 2, 3, '...', 12].map((p, i) => (
              <button key={i} className={`min-w-[40px] h-10 rounded-xl text-sm font-bold transition-all ${
                p === 1 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-900'
              }`}>
                {p}
              </button>
            ))}
            <button className="p-2 rounded-xl border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-400">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
