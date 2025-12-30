
import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  DollarSign, 
  Clock, 
  UserPlus, 
  Link, 
  Check, 
  Copy, 
  Shield, 
  Users, 
  Mail, 
  MoreVertical,
  UserCheck,
  UserX,
  Plus,
  Trash2
} from 'lucide-react';
import { Role } from '../../types';

interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'Active' | 'Pending' | 'Inactive';
  joined: string;
}

export const SettingsView: React.FC<{ activePath?: string }> = ({ activePath }) => {
  // Sync activeTab with activePath if provided
  const [activeTab, setActiveTab] = useState<'billing' | 'staff'>(() => {
    if (activePath?.includes('billing')) return 'billing';
    return 'staff';
  });

  useEffect(() => {
    if (activePath?.includes('billing')) setActiveTab('billing');
    else if (activePath?.includes('staff')) setActiveTab('staff');
  }, [activePath]);

  const [inviteData, setInviteData] = useState({ name: '', email: '', role: '' as Role });
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Mock initial staff and pending invitations
  const [staffList, setStaffList] = useState<StaffMember[]>([
    { id: '1', name: 'Capt. Ibrahim Okafor', email: 'okafor.i@ncs.gov.ng', role: 'admin', status: 'Active', joined: 'Jan 2024' },
    { id: '2', name: 'Inspector Aisha Musa', email: 'musa.a@ncs.gov.ng', role: 'inspection_clerk', status: 'Active', joined: 'Feb 2024' },
    { id: '3', name: 'Sgt. John Adebayo', email: 'adebayo.j@ncs.gov.ng', role: 'security', status: 'Active', joined: 'Mar 2024' },
    { id: '4', name: 'Sarah Accountant', email: 'sarah.acc@ogiw.logistics', role: 'accounting', status: 'Pending', joined: 'May 2024' },
  ]);

  const handleGenerateLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteData.email || !inviteData.role || !inviteData.name) return;
    
    // Simulate secure link generation
    const token = btoa(inviteData.email + Date.now());
    const link = `${window.location.origin}/setup-password?token=${token}&role=${inviteData.role}&name=${encodeURIComponent(inviteData.name)}`;
    setGeneratedLink(link);

    // Add to staff list as Pending
    const newStaff: StaffMember = {
      id: Math.random().toString(36).substr(2, 9),
      name: inviteData.name,
      email: inviteData.email,
      role: inviteData.role,
      status: 'Pending',
      joined: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    };

    setStaffList([newStaff, ...staffList]);
  };

  const removeStaff = (id: string) => {
    setStaffList(staffList.filter(s => s.id !== id));
  };

  const copyLink = () => {
    if (generatedLink) {
      navigator.clipboard.writeText(generatedLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-blue-600 rounded-[1.5rem] text-white shadow-xl shadow-blue-500/20">
            <Settings size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Terminal Administration</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Configure global billing, rates, and high-level staff permissions</p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 p-1.5 bg-gray-100 dark:bg-gray-800 rounded-[1.5rem] w-fit">
        <button 
          onClick={() => setActiveTab('billing')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'billing' ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}
        >
          <DollarSign size={14} /> Billing & Rates
        </button>
        <button 
          onClick={() => setActiveTab('staff')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'staff' ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}
        >
          <Users size={14} /> Staff Onboarding
        </button>
      </div>

      {activeTab === 'billing' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm space-y-8">
            <h3 className="text-sm font-black uppercase text-gray-400 flex items-center gap-2 tracking-[0.2em]">
              Price List Management
            </h3>
            <div className="space-y-4">
              {[
                { label: '20ft Container THC', val: '80,000' },
                { label: '40ft HC Container THC', val: '120,000' },
                { label: 'SUV Vehicle Rate', val: '25,000' },
                { label: 'Saloon Car Rate', val: '15,000' }
              ].map((p, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-gray-50 dark:bg-gray-900 rounded-[1.5rem] group hover:bg-gray-100 dark:hover:bg-gray-800/80 transition-colors">
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-400">{p.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-400">₦</span>
                    <input type="text" defaultValue={p.val} className="w-28 text-right bg-white dark:bg-gray-800 p-2.5 rounded-xl text-xs font-black dark:text-white outline-none ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl text-xs font-black uppercase tracking-widest hover:opacity-90 transition-all">
              Save Rate Changes
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm space-y-8">
            <h3 className="text-sm font-black uppercase text-gray-400 flex items-center gap-2 tracking-[0.2em]">
              Storage & Demurrage Policy
            </h3>
            <div className="p-8 bg-blue-50 dark:bg-blue-900/20 rounded-[2rem] border border-blue-100 dark:border-blue-800/50 space-y-6">
               <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-blue-600 block tracking-widest">Import Free Days</label>
                   <input type="number" defaultValue={3} className="w-full p-4 rounded-2xl bg-white dark:bg-gray-800 text-sm font-black dark:text-white shadow-sm ring-1 ring-blue-100 dark:ring-blue-800/50" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-blue-600 block tracking-widest">Transit Free Days</label>
                   <input type="number" defaultValue={4} className="w-full p-4 rounded-2xl bg-white dark:bg-gray-800 text-sm font-black dark:text-white shadow-sm ring-1 ring-blue-100 dark:ring-blue-800/50" />
                 </div>
               </div>
               <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-blue-200 dark:border-blue-700">
                  <p className="text-[10px] text-blue-500 font-bold leading-relaxed italic">
                    Note: Adjusting free days affects all active consignments from the next billing cycle. Demurrage is calculated daily thereafter.
                  </p>
               </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl text-blue-600">
                  <UserPlus size={20} />
                </div>
                <h3 className="text-sm font-black uppercase text-gray-400 tracking-[0.2em]">
                  Register New Staff
                </h3>
              </div>

              <form onSubmit={handleGenerateLink} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Staff Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={inviteData.name}
                    onChange={e => setInviteData({...inviteData, name: e.target.value})}
                    placeholder="e.g. Sgt. Ibrahim Musa" 
                    className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 text-sm dark:text-white outline-none ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 transition-all" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Official Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      type="email" 
                      required
                      value={inviteData.email}
                      onChange={e => setInviteData({...inviteData, email: e.target.value})}
                      placeholder="staff@ogiw.logistics.com" 
                      className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 text-sm dark:text-white outline-none ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 transition-all" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Operational Role / Command</label>
                  <select 
                    required
                    value={inviteData.role}
                    onChange={e => setInviteData({...inviteData, role: e.target.value as Role})}
                    className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 text-sm dark:text-white outline-none ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 transition-all"
                  >
                    <option value="">Select Role...</option>
                    <option value="super_admin">Super Administrator</option>
                    <option value="admin">Terminal Admin Manager</option>
                    <option value="entry_clerk">Gate Entry Clerk</option>
                    <option value="doc_clerk">Documentation Officer</option>
                    <option value="inspection_clerk">Customs Examiner</option>
                    <option value="accounting">Terminal Cashier / Accounting</option>
                    <option value="exit_clerk">Gate Exit Clerk</option>
                    <option value="security">Security Detail / Escort</option>
                  </select>
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-3 text-xs uppercase tracking-widest"
                >
                  <Link size={16} /> Generate Invitation Link
                </button>
              </form>
            </div>

            {generatedLink && (
              <div className="bg-blue-600 p-8 rounded-[2.5rem] text-white shadow-2xl animate-in slide-in-from-bottom-8 duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                <h3 className="font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2 mb-4">
                  <UserCheck size={18} className="bg-white/20 rounded-lg p-1" /> Onboarding Link Ready
                </h3>
                <p className="text-xs opacity-80 mb-8 leading-relaxed font-medium">This unique link allows the staff to set their credentials. Valid for 24 hours.</p>
                <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex items-center gap-3">
                   <input readOnly value={generatedLink} className="flex-1 bg-transparent border-none text-[10px] font-mono outline-none truncate" />
                   <button onClick={copyLink} className="p-2.5 bg-white text-blue-600 rounded-xl shadow-lg hover:scale-105 transition-all">
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                   </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-gray-50 dark:border-gray-700 flex justify-between items-center">
                 <h3 className="text-sm font-black uppercase text-gray-400 tracking-[0.2em] flex items-center gap-2">
                   <Shield size={16} /> Personnel Directory
                 </h3>
                 <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-500">
                    {staffList.length} Members
                 </span>
              </div>
              
              <div className="divide-y divide-gray-50 dark:divide-gray-800 max-h-[600px] overflow-y-auto scrollbar-hide">
                {staffList.map((staff) => (
                  <div key={staff.id} className="p-6 flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-gray-900/20 transition-all group animate-in slide-in-from-top-2">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-black text-sm shadow-lg ${
                        staff.status === 'Pending' ? 'bg-amber-500 shadow-amber-500/10' : 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-500/10'
                      }`}>
                        {staff.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-black text-gray-900 dark:text-white tracking-tight">{staff.name}</p>
                          <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                            staff.status === 'Active' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 
                            staff.status === 'Pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
                            'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                          }`}>
                            {staff.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-0.5">
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{staff.role.replace('_', ' ')}</p>
                          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                          <p className="text-[10px] text-gray-400 font-medium">{staff.email}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {staff.status === 'Pending' ? (
                        <button onClick={() => removeStaff(staff.id)} className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-xl transition-all" title="Revoke Invitation">
                          <Trash2 size={18} />
                        </button>
                      ) : (
                        <>
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-xl transition-all">
                            <UserCheck size={18} />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-xl transition-all">
                            <UserX size={18} />
                          </button>
                        </>
                      )}
                      <button className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
