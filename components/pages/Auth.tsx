
import React, { useState } from 'react';
import { User, Lock, ArrowRight, ShieldCheck, Globe, CheckCircle } from 'lucide-react';
import { Role } from '../../types';

interface AuthProps {
  onLogin: (role: Role) => void;
  currentPath: string;
}

export const Auth: React.FC<AuthProps> = ({ onLogin, currentPath }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [setupSuccess, setSetupSuccess] = useState(false);
  const [error, setError] = useState('');

  const isSetupMode = currentPath.includes('setup-password');
  const queryParams = new URLSearchParams(window.location.search);
  const staffName = queryParams.get('name') || 'New Staff Member';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (isSetupMode) {
      setTimeout(() => {
        setSetupSuccess(true);
        setLoading(false);
        setTimeout(() => {
          window.history.pushState(null, '', '/login');
          window.dispatchEvent(new PopStateEvent('popstate'));
        }, 3000);
      }, 2000);
      return;
    }

    // Role Simulation
    setTimeout(() => {
      const emailLower = email.toLowerCase();
      
      // 1. Check persistent mock users first
      const registeredUsers = JSON.parse(localStorage.getItem('mock_users') || '[]');
      const foundUser = registeredUsers.find((u: any) => u.email.toLowerCase() === emailLower);

      if (foundUser) {
        onLogin(foundUser.role);
        setLoading(false);
        return;
      }

      // 2. Keyword fallback for testing
      let role: Role = '';
      if (emailLower.includes('superadmin')) role = 'super_admin';
      else if (emailLower.includes('admin')) role = 'admin';
      else if (emailLower.includes('entry')) role = 'entry_clerk';
      else if (emailLower.includes('doc')) role = 'doc_clerk';
      else if (emailLower.includes('inspect')) role = 'inspection_clerk';
      else if (emailLower.includes('finance')) role = 'accounting';
      else if (emailLower.includes('exit')) role = 'exit_clerk';
      else if (emailLower.includes('security')) role = 'security';
      
      if (role) {
        onLogin(role);
      } else {
        setError('Operational ID not found in terminal directory.');
      }
      setLoading(false);
    }, 1200);
  };

  const isAdminLogin = currentPath === 'admin-login';

  if (setupSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-6">
        <div className="bg-white dark:bg-gray-800 p-12 rounded-[2.5rem] shadow-2xl text-center max-w-md w-full animate-in zoom-in-95 duration-500">
           <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
             <CheckCircle size={40} />
           </div>
           <h2 className="text-2xl font-black dark:text-white mb-2">Account Ready!</h2>
           <p className="text-gray-500 dark:text-gray-400">Your password has been successfully set. Redirecting to terminal login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 dark:bg-blue-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-gray-800 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 dark:shadow-black/50 overflow-hidden relative z-10 border border-gray-100 dark:border-gray-700">
        
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white relative">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 pointer-events-none" />
           <div className="relative">
             <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 text-xl font-black">G</div>
             <h2 className="text-4xl font-black mb-4 tracking-tighter uppercase tracking-widest leading-none">LogiTrack<br/>Terminal</h2>
             <p className="text-blue-100 text-lg leading-relaxed max-w-md font-medium">Departmental Node: Authenticate to access your assigned command station.</p>
           </div>
           <div className="relative grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                <ShieldCheck className="mb-2 text-blue-200" size={20} />
                <h4 className="font-bold text-sm tracking-tight">Access Control</h4>
                <p className="text-[10px] text-blue-200 mt-1 uppercase tracking-widest font-bold">Role-Based Node</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                <Globe className="mb-2 text-blue-200" size={20} />
                <h4 className="font-bold text-sm tracking-tight">Live Network</h4>
                <p className="text-[10px] text-blue-200 mt-1 uppercase tracking-widest font-bold">Transit Secured</p>
              </div>
           </div>
        </div>

        <div className="p-8 md:p-16 flex flex-col justify-center">
          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tighter uppercase tracking-widest">
              {isSetupMode ? 'Credential Setup' : isAdminLogin ? 'Command Center' : 'Station Login'}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 font-medium">
              {isSetupMode ? `Welcome ${staffName}, configure your password.` : 'Enter your operational credentials'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isSetupMode && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Official ID / Email</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User size={18} className="text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. entry@ogiw.ng"
                    className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 block w-full pl-11 p-4 transition-all outline-none"
                  />
                </div>
                {error && <p className="text-rose-500 text-[10px] font-black uppercase mt-1 ml-1">{error}</p>}
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider ml-1">Hint: Register staff in Core Administration first.</p>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Station Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 block w-full pl-11 p-4 transition-all outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2 transition-all uppercase text-[10px] tracking-widest"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isSetupMode ? 'Join Terminal Command' : 'Authenticate Entry'}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {!isSetupMode && (
            <div className="mt-12 text-center">
               <button onClick={() => { window.history.pushState(null, '', isAdminLogin ? '/login' : '/admin-login'); window.dispatchEvent(new PopStateEvent('popstate')); }} className="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-gray-100 dark:border-gray-700 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all">
                 Switch to {isAdminLogin ? 'Staff Portal' : 'Admin Gateway'}
               </button>
            </div>
          )}
        </div>
      </div>
      
      <p className="absolute bottom-8 text-[10px] text-gray-400 font-black uppercase tracking-widest z-10">
        &copy; 2024 Only God Is Wise Nig Ltd Logistics
      </p>
    </div>
  );
};
