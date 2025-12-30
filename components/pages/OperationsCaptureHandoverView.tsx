
import React, { useState } from 'react';
import { Truck, Shield, Phone, FileText, CheckCircle, Clipboard, ArrowRight, Printer, RotateCcw } from 'lucide-react';

export const OperationsCaptureHandoverView: React.FC<{ activePath: string }> = ({ activePath }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    itemType: 'Container',
    tradeCat: 'Import',
    escortName: '',
    policeSvcNo: '',
    escortPhone: '',
    landingCertNo: '',
    transportId: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      itemType: 'Container',
      tradeCat: 'Import',
      escortName: '',
      policeSvcNo: '',
      escortPhone: '',
      landingCertNo: '',
      transportId: ''
    });
  };

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20">
        <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-12 text-center border border-gray-100 dark:border-gray-700 shadow-xl">
           <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
             <CheckCircle size={48} />
           </div>
           <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">Capture Verified!</h2>
           <p className="text-gray-500 dark:text-gray-400 mb-10 max-w-md mx-auto font-medium">
             Consignment <strong>{formData.transportId || 'TCLU-9283-X'}</strong> has been successfully captured. Gate Entry Slip generated.
           </p>
           
           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <button onClick={() => window.print()} className="w-full sm:w-auto px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2">
               <Printer size={18} /> Print Entry Slip
             </button>
             <button onClick={handleReset} className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
               <RotateCcw size={18} /> New Capture
             </button>
           </div>
        </div>
        
        <div className="bg-blue-50 dark:bg-blue-900/10 p-8 rounded-[2rem] border border-blue-100 dark:border-blue-800/50">
           <h4 className="font-black text-blue-600 dark:text-blue-400 text-xs uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
             <Shield size={16} /> Command Directive
           </h4>
           <p className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed font-medium">
             Ensure the driver proceeds directly to <strong>Yard Zone B</strong> for inspection. Security Escort <strong>{formData.escortName || 'Assigned Officer'}</strong> has been notified via the mobile node.
           </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-10 border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="flex items-center gap-5 mb-10 relative">
          <div className="p-4 bg-blue-600 text-white rounded-[1.5rem] shadow-xl shadow-blue-500/20">
            <Clipboard size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Gate Capture Protocol</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Entry Clerk Station: Log consignment from Port/Border entry</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Trade Category</label>
            <select 
              required
              className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 text-sm dark:text-white ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            >
              <option>Import (Direct Bonded)</option>
              <option>Export Manifest</option>
              <option>Transit (Cross-Border)</option>
              <option>ETLS (ECOWAS Relief)</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Transport ID / Truck Plate</label>
            <div className="relative group">
              <Truck className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input 
                type="text" 
                required
                value={formData.transportId}
                onChange={e => setFormData({...formData, transportId: e.target.value})}
                placeholder="ABC-123-XY" 
                className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl pl-12 p-4 text-sm dark:text-white ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 transition-all outline-none" 
              />
            </div>
          </div>

          <div className="md:col-span-2 border-t border-gray-100 dark:border-gray-700 pt-8 mt-4">
            <h3 className="text-sm font-black text-gray-900 dark:text-white mb-6 flex items-center gap-2 uppercase tracking-widest">
              <Shield size={16} className="text-blue-500" /> NCS Escort Command
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Officer Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.escortName}
                  onChange={e => setFormData({...formData, escortName: e.target.value})}
                  placeholder="e.g. Sgt. Ibrahim"
                  className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 text-sm dark:text-white ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Service No.</label>
                <input 
                  type="text" 
                  required
                  value={formData.policeSvcNo}
                  onChange={e => setFormData({...formData, policeSvcNo: e.target.value})}
                  placeholder="SVC-0000" 
                  className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 text-sm dark:text-white ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Officer Phone</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="tel" 
                    placeholder="+234..." 
                    className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl pl-10 p-4 text-sm dark:text-white ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 mt-8">
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-500/25 flex items-center justify-center gap-3 transition-all uppercase text-xs tracking-widest">
              <CheckCircle size={20} /> Capture Item & Issue Entry Slip
            </button>
          </div>
        </form>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/10 p-8 rounded-[2rem] border border-amber-100 dark:border-amber-900/20 flex gap-4">
        <AlertTriangle size={24} className="text-amber-500 flex-shrink-0" />
        <div>
          <h4 className="font-black text-amber-700 dark:text-amber-400 flex items-center gap-2 mb-2 text-xs uppercase tracking-widest">
            Transloading Protocol Alert
          </h4>
          <p className="text-sm text-amber-600 dark:text-amber-400 opacity-90 font-medium">
            For transloading trucks, ensure the "Letter of Indemnity" is verified before "Stamping In". Terminal Permit must be issued via the Documentation module upon arrival.
          </p>
        </div>
      </div>
    </div>
  );
};

const AlertTriangle = ({ size, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>
  </svg>
);
