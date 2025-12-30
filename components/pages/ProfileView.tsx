
import React from 'react';
import { User, Shield, Briefcase, Mail, Phone, Calendar, BadgeCheck } from 'lucide-react';

export const ProfileView: React.FC<{ activePath?: string }> = () => {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500 space-y-8">
      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-10 border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
          <div className="relative group">
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 p-1">
              <div className="w-full h-full rounded-full border-4 border-white dark:border-gray-800 overflow-hidden flex items-center justify-center text-white text-5xl font-black">
                A
              </div>
            </div>
            <div className="absolute bottom-2 right-2 p-2 bg-emerald-500 text-white rounded-full border-4 border-white dark:border-gray-800 shadow-lg">
              <BadgeCheck size={20} />
            </div>
          </div>

          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <h1 className="text-3xl font-black dark:text-white tracking-tight">Admin User</h1>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-blue-200 dark:border-blue-800">Operations Manager</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 flex items-center justify-center md:justify-start gap-2">
              <Briefcase size={16} /> Terminal A • Service ID: LT-29481-OPS
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Mail size={16} /> admin@logitrack.pro
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Phone size={16} /> +234 800 123 4567
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
           <h3 className="text-sm font-bold uppercase text-gray-400 tracking-widest mb-6 flex items-center gap-2">
             <Shield size={16} /> Access Privileges
           </h3>
           <div className="space-y-4">
              {[
                { label: 'Document Authorization', status: 'Enabled' },
                { label: 'Financial Settlement', status: 'Full Access' },
                { label: 'Gate Release Protocol', status: 'Enabled' },
                { label: 'System Configuration', status: 'Full Access' }
              ].map((p, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{p.label}</span>
                  <span className="text-emerald-500 font-bold">{p.status}</span>
                </div>
              ))}
           </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
           <h3 className="text-sm font-bold uppercase text-gray-400 tracking-widest mb-6 flex items-center gap-2">
             <Calendar size={16} /> Activity Snapshot
           </h3>
           <div className="space-y-6">
              <div className="flex gap-4">
                 <div className="w-1 h-10 bg-blue-500 rounded-full"></div>
                 <div>
                   <p className="text-xs font-bold dark:text-white">Authorized Release TDO-092</p>
                   <p className="text-[10px] text-gray-400">2 hours ago</p>
                 </div>
              </div>
              <div className="flex gap-4">
                 <div className="w-1 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                 <div>
                   <p className="text-xs font-bold dark:text-white">Updated Yard Pricing Logic</p>
                   <p className="text-[10px] text-gray-400">Yesterday at 16:45</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
