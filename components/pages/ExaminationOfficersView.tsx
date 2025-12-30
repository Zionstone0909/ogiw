
import React from 'react';
import { Shield, BadgeCheck, Mail, Search, Award } from 'lucide-react';

export const ExaminationOfficersView: React.FC = () => {
  const officers = [
    { name: 'Capt. Ibrahim Okafor', role: 'Head of Physical Exam', id: 'SVC-2940', email: 'okafor.i@ncs.gov.ng', status: 'On-Duty' },
    { name: 'Inspector Aisha Musa', role: 'Seal Integrity Specialist', id: 'SVC-1120', email: 'musa.a@ncs.gov.ng', status: 'On-Duty' },
    { name: 'Sgt. John Adebayo', role: 'Gate Verification Lead', id: 'SVC-8821', email: 'adebayo.j@ncs.gov.ng', status: 'On-Break' },
    { name: 'Sgt. Emmanuel Uche', role: 'Escort Coordinator', id: 'SVC-4412', email: 'uche.e@ncs.gov.ng', status: 'On-Duty' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">NCS Terminal Command</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Official personnel directory for Only God Is Wise Nig Ltd</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {officers.map((officer, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-8 rounded-[2rem] border border-gray-100 dark:border-gray-700 shadow-sm space-y-6 relative overflow-hidden group hover:shadow-xl hover:shadow-blue-500/5 transition-all">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Shield size={80} />
            </div>
            
            <div className="flex items-center gap-4 relative">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-blue-500/20">
                {officer.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{officer.name}</h3>
                <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-lg">{officer.role}</span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-gray-50 dark:border-gray-700">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <BadgeCheck size={14} className="text-emerald-500" />
                <span className="font-mono">Service ID: {officer.id}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Mail size={14} />
                <span>{officer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase mt-2">
                <div className={`w-2 h-2 rounded-full ${officer.status === 'On-Duty' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></div>
                <span className={officer.status === 'On-Duty' ? 'text-emerald-500' : 'text-amber-500'}>{officer.status}</span>
              </div>
            </div>

            <button className="w-full py-4 bg-gray-50 dark:bg-gray-900 rounded-2xl text-[10px] font-black uppercase text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all flex items-center justify-center gap-2">
              <Award size={14} /> View Deployment File
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
