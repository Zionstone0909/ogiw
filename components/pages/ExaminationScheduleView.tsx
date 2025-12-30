
import React from 'react';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Plus, MapPin } from 'lucide-react';

export const ExaminationScheduleView: React.FC = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = Array.from({ length: 14 }).map((_, i) => ({
    date: i + 1,
    active: i === 4,
    items: i === 4 ? 8 : i % 3 === 0 ? 3 : 0
  }));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Examination Schedule</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Plan and manage physical inspections</p>
        </div>
        <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 flex items-center gap-2">
          <Plus size={18} /> Schedule New
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold dark:text-white flex items-center gap-2">
                <CalendarIcon size={20} className="text-blue-600" />
                May 2024
              </h3>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><ChevronLeft size={18} /></button>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"><ChevronRight size={18} /></button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {days.map(d => <div key={d} className="text-center text-[10px] font-bold text-gray-400 uppercase pb-4">{d}</div>)}
              {dates.map((d, i) => (
                <div key={i} className={`aspect-square p-2 rounded-2xl border transition-all ${
                  d.active 
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30' 
                    : 'border-gray-50 dark:border-gray-800 hover:border-blue-200'
                }`}>
                  <span className={`text-xs font-bold ${d.active ? 'text-blue-700 dark:text-blue-400' : 'text-gray-500'}`}>{d.date}</span>
                  {d.items > 0 && (
                    <div className="mt-1">
                      <div className="h-1 w-full bg-blue-600 rounded-full"></div>
                      <p className="text-[10px] text-gray-400 mt-1">{d.items} slots</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="p-6 border-b border-gray-50 dark:border-gray-700">
              <h3 className="font-bold dark:text-white">Active Slots - May 5th</h3>
            </div>
            <div className="divide-y divide-gray-50 dark:divide-gray-700">
              {[
                { time: '09:00 AM', item: 'TCLU-928', bay: 'Bay A', officer: 'Capt. Okafor' },
                { time: '10:30 AM', item: 'MSCU-112', bay: 'Bay C', officer: 'Inspector J.' },
                { time: '02:00 PM', item: 'OOLU-441', bay: 'Bay A', officer: 'Sgt. Musa' }
              ].map((slot, i) => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors">
                  <div className="flex items-center gap-6">
                    <div className="text-sm font-bold text-blue-600 dark:text-blue-400 w-20">{slot.time}</div>
                    <div>
                      <p className="text-sm font-bold dark:text-white">{slot.item}</p>
                      <p className="text-[10px] text-gray-500 uppercase flex items-center gap-1">
                        <MapPin size={10} /> {slot.bay} • {slot.officer}
                      </p>
                    </div>
                  </div>
                  <button className="text-xs font-bold text-gray-400 hover:text-blue-600">Modify</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm h-fit">
          <h3 className="font-bold dark:text-white mb-6">Queue Status</h3>
          <div className="space-y-6">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
              <p className="text-2xl font-black text-blue-600">12</p>
              <p className="text-[10px] text-gray-400 uppercase font-bold">Unassigned Items</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Urgent Requests</p>
              <div className="p-3 bg-rose-50 dark:bg-rose-900/20 rounded-xl border border-rose-100 dark:border-rose-900/20">
                <p className="text-xs font-bold text-rose-600">FAST-TRACK-882</p>
                <p className="text-[10px] text-rose-400">Transit Cargo • 2h delay</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
