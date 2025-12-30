
import React from 'react';
import { Globe, Clock, Shield, Mail, Phone } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-blue-600 rounded-3xl mx-auto flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-blue-500/30">L</div>
        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">LogiTrack Pro v3.5</h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto">Enterprise terminal operating system designed for modern global trade, transit management, and bonded warehouse logistics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 text-center space-y-4">
          <Clock className="mx-auto text-blue-600" size={32} />
          <h3 className="font-bold dark:text-white">Terminal Hours</h3>
          <p className="text-xs text-gray-500 font-bold uppercase">Open 24/7</p>
        </div>
        <div className="p-8 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 text-center space-y-4">
          <Globe className="mx-auto text-indigo-600" size={32} />
          <h3 className="font-bold dark:text-white">Network</h3>
          <p className="text-xs text-gray-500 font-bold uppercase">5 Global Port Hubs</p>
        </div>
        <div className="p-8 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 text-center space-y-4">
          <Shield className="mx-auto text-emerald-600" size={32} />
          <h3 className="font-bold dark:text-white">Compliant</h3>
          <p className="text-xs text-gray-500 font-bold uppercase">ISO 27001 Certified</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-3xl p-10 border border-gray-100 dark:border-gray-700">
        <h2 className="text-2xl font-bold dark:text-white mb-8">Technical Support</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl"><Mail className="text-gray-400" /></div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email Support</p>
              <p className="font-bold dark:text-white">support@logitrack.pro</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl"><Phone className="text-gray-400" /></div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Direct Hotline</p>
              <p className="font-bold dark:text-white">+234 (800) LOGI-PRO</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
