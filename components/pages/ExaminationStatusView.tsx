
import React from 'react';
import { Search, RotateCcw, CheckCircle, AlertCircle, CloudRain, Moon } from 'lucide-react';

export const ExaminationStatusView: React.FC = () => {
  const items = [
    { id: 'TCLU-9283-0', status: 'In Progress', type: '40ft HC', officer: 'Okafor', progress: 65 },
    { id: 'MSCU-1123-5', status: 'Incomplete', reason: 'Rain Stopped', type: '20ft Dry', officer: 'Musa', progress: 40 },
    { id: 'OOLU-4412-9', status: 'Scheduled', type: '20ft Dry', officer: 'John', progress: 0 },
    { id: 'MAEU-8821-2', status: 'Complete', type: '40ft HC', officer: 'Okafor', progress: 100 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Exam Progress Tracker</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Real-time status of physical inspections</p>
        </div>
        <div className="flex gap-2">
           <button className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600"><RotateCcw size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden group">
            <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity`}>
              {item.status === 'In Progress' && <RotateCcw size={48} />}
              {item.status === 'Complete' && <CheckCircle size={48} />}
              {item.status === 'Incomplete' && <CloudRain size={48} />}
              {item.status === 'Scheduled' && <Search size={48} />}
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                item.status === 'Complete' ? 'bg-emerald-100 text-emerald-700' :
                item.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                item.status === 'Incomplete' ? 'bg-rose-100 text-rose-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {item.status}
              </span>
              {item.reason && <span className="text-[10px] text-rose-500 font-bold flex items-center gap-1"><AlertCircle size={10} /> {item.reason}</span>}
            </div>

            <h3 className="text-lg font-black dark:text-white mb-1 font-mono">{item.id}</h3>
            <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-6">{item.type} • {item.officer}</p>

            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase text-gray-400">
                <span>Verification</span>
                <span>{item.progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    item.status === 'Complete' ? 'bg-emerald-500' :
                    item.status === 'Incomplete' ? 'bg-rose-500' :
                    'bg-blue-600'
                  }`}
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>
            </div>
            
            <div className="mt-6 flex gap-2">
              <button className="flex-1 py-2 text-[10px] font-bold uppercase bg-gray-50 dark:bg-gray-900 rounded-xl hover:bg-gray-100 transition-colors dark:text-gray-300">Logs</button>
              <button className="flex-1 py-2 text-[10px] font-bold uppercase bg-gray-50 dark:bg-gray-900 rounded-xl hover:bg-gray-100 transition-colors dark:text-gray-300">Contact</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
