
import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Users, 
  Plus, 
  Filter, 
  Search, 
  UserPlus, 
  Shield, 
  ShieldCheck,
  CheckCircle,
  Box,
  LayoutGrid,
  MapPin,
  X,
  Phone,
  BadgeCheck,
  Save,
  Trash2,
  Mail,
  Building2
} from 'lucide-react';
import { Role } from '../../types';

interface Consignment {
  id: string;
  type: string;
  status: 'Arrived' | 'Examining' | 'Stored' | 'Cleared' | 'Exited';
  yard: string;
  ncsRelease: string | null;
  entryDate: string;
  agentName: string;
}

interface Personnel {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  svcNo: string;
  status: 'Active' | 'On-Leave' | 'Suspended';
  phone: string;
}

// Role to Department mapping
const ROLE_DEPARTMENT_MAP: Record<string, string> = {
  super_admin: 'Terminal Command',
  admin: 'Operations Administration',
  entry_clerk: 'Gate Operations',
  doc_clerk: 'Documentation Unit',
  inspection_clerk: 'Customs Examination',
  accounting: 'Finance & Accounts',
  exit_clerk: 'Transit & Exit Control',
  security: 'Terminal Security'
};

export const CoreView: React.FC<{ activePath: string }> = ({ activePath }) => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'users'>(
    activePath === 'users' ? 'users' : 'inventory'
  );
  
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState<string | null>(null);
  const [showClearanceModal, setShowClearanceModal] = useState<string | null>(null);
  
  // Registration Form State
  const [staffData, setStaffData] = useState({ 
    name: '', 
    email: '', 
    role: '' as Role, 
    department: '',
    svcNo: '', 
    phone: '' 
  });
  
  const [isSuccess, setIsSuccess] = useState(false);

  // Load personnel from localStorage or use defaults
  const [personnelList, setPersonnelList] = useState<Personnel[]>(() => {
    const saved = localStorage.getItem('mock_users');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', name: 'Capt. Ibrahim Okafor', role: 'entry_clerk', department: 'Gate Operations', email: 'okafor.i@ogiw.ng', svcNo: 'SVC-2940', status: 'Active', phone: '+234 801 000 0001' },
      { id: '2', name: 'Inspector Aisha Musa', role: 'inspection_clerk', department: 'Customs Examination', email: 'musa.a@ogiw.ng', svcNo: 'SVC-1120', status: 'Active', phone: '+234 801 000 0002' },
      { id: '3', name: 'Sarah Accountant', role: 'accounting', department: 'Finance & Accounts', email: 'sarah.acc@ogiw.ng', svcNo: 'SVC-8821', status: 'Active', phone: '+234 801 000 0003' }
    ];
  });

  // Persist users whenever the list changes
  useEffect(() => {
    localStorage.setItem('mock_users', JSON.stringify(personnelList));
  }, [personnelList]);

  const handleRoleChange = (role: Role) => {
    setStaffData(prev => ({
      ...prev,
      role,
      department: ROLE_DEPARTMENT_MAP[role] || 'Unassigned'
    }));
  };

  // Mock Inventory Data
  const [consignments, setConsignments] = useState<Consignment[]>([
    { id: 'TCLU-92834-X', type: '40ft HC', status: 'Stored', yard: 'Row B / Slot 4A', ncsRelease: null, entryDate: '12-May-2024', agentName: 'Global Shipping Ltd' },
    { id: 'MSCU-11209-5', type: '20ft Dry', status: 'Arrived', yard: 'Inbound Gate', ncsRelease: null, entryDate: '14-May-2024', agentName: 'Consolidated Agents' },
    { id: 'OOLU-44122-9', type: 'SUV (Toyota)', status: 'Cleared', yard: 'Holding Area B', ncsRelease: 'NCS-RLS-2024-001', entryDate: '10-May-2024', agentName: 'West Africa Logi' },
    { id: 'MAEU-88211-0', type: '40ft Dry', status: 'Arrived', yard: 'Gate Inbound', ncsRelease: null, entryDate: '14-May-2024', agentName: 'Express Clearing' },
  ]);

  const handleRegisterStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffData.email || !staffData.role || !staffData.name) return;

    const newPersonnel: Personnel = {
      id: Math.random().toString(36).substr(2, 9),
      name: staffData.name,
      email: staffData.email.toLowerCase(),
      role: staffData.role,
      department: staffData.department,
      svcNo: staffData.svcNo || `LT-${Math.floor(Math.random() * 10000)}`,
      status: 'Active',
      phone: staffData.phone
    };

    setPersonnelList([newPersonnel, ...personnelList]);
    setIsSuccess(true);
    
    setTimeout(() => {
      setIsSuccess(false);
      setShowAddStaffModal(false);
      setStaffData({ name: '', email: '', role: '' as Role, department: '', svcNo: '', phone: '' });
    }, 2000);
  };

  const removePersonnel = (id: string) => {
    if (window.confirm("Are you sure you want to revoke this user's terminal access?")) {
      setPersonnelList(personnelList.filter(p => p.id !== id));
    }
  };

  const executeStore = (id: string, location: string) => {
    setConsignments(prev => prev.map(c => 
      c.id === id ? { ...c, status: 'Stored', yard: location } : c
    ));
    setShowStoreModal(null);
  };

  const executeClearance = (id: string, releaseNo: string) => {
    setConsignments(prev => prev.map(c => 
      c.id === id ? { ...c, status: 'Cleared', ncsRelease: releaseNo } : c
    ));
    setShowClearanceModal(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Terminal Control Center</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Operational Oversight: Cargo stacking, Examination & Personnel (NCS Protocol)</p>
        </div>
        <div className="flex gap-2">
          {activeTab === 'users' ? (
            <button 
              type="button"
              onClick={() => setShowAddStaffModal(true)} 
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95"
            >
              <UserPlus size={16} /> Add New Staff
            </button>
          ) : (
            <button type="button" className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95">
              <Plus size={16} /> Pre-Alert Entry
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-2 p-1.5 bg-gray-100 dark:bg-gray-800 rounded-[1.5rem] w-fit">
        <button type="button" onClick={() => setActiveTab('inventory')} className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'inventory' ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>
          <Box size={14} /> Cargo Inventory
        </button>
        <button type="button" onClick={() => setActiveTab('users')} className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'users' ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500'}`}>
          <Users size={14} /> Personnel List
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 dark:border-gray-700 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500" size={18} />
            <input type="text" placeholder={`Filter ${activeTab === 'inventory' ? 'consignment, yard or agent' : 'staff members'}...`} className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-900 border-none rounded-[1.5rem] text-sm dark:text-white outline-none ring-1 ring-transparent focus:ring-blue-500/10 transition-all" />
          </div>
          <button type="button" className="flex items-center justify-center gap-2 px-6 py-4 bg-gray-50 dark:bg-gray-900 rounded-[1.5rem] text-gray-500 text-xs font-black uppercase tracking-widest hover:bg-gray-100 transition-all">
            <Filter size={18} /> Refine List
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-gray-900/50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                <th className="px-8 py-5">{activeTab === 'inventory' ? 'Consignment' : 'Full Name'}</th>
                <th className="px-8 py-5">{activeTab === 'inventory' ? 'Logistics Detail' : 'Department & Role'}</th>
                <th className="px-8 py-5">{activeTab === 'inventory' ? 'Stacking Area' : 'Status'}</th>
                <th className="px-8 py-5">Life-cycle Status</th>
                <th className="px-8 py-5 text-right">Operational Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {activeTab === 'inventory' ? consignments.map(item => (
                <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/20 transition-all group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.status === 'Cleared' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                        <Package size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-black text-gray-900 dark:text-white font-mono tracking-tighter">{item.id}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{item.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-200">{item.agentName}</p>
                    <p className="text-[10px] text-gray-500 font-medium">Entered: {item.entryDate}</p>
                  </td>
                  <td className="px-8 py-5">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500 bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-xl">
                      <MapPin size={12} className="text-blue-500" /> {item.yard}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      item.status === 'Cleared' ? 'bg-emerald-100 text-emerald-700' :
                      item.status === 'Stored' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'Cleared' ? 'bg-emerald-500' : 'bg-blue-500'}`}></div>
                      {item.status}
                    </div>
                    {item.ncsRelease && <p className="text-[9px] text-emerald-500 font-black uppercase mt-1 ml-4">{item.ncsRelease}</p>}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                      {item.status === 'Arrived' && (
                        <button type="button" onClick={() => setShowStoreModal(item.id)} className="px-4 py-2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-blue-700">Store Unit</button>
                      )}
                      {item.status === 'Stored' && (
                        <button type="button" onClick={() => setShowClearanceModal(item.id)} className="px-4 py-2 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-700">Clearance/TDO</button>
                      )}
                      <button type="button" className="p-2.5 bg-gray-100 dark:bg-gray-900 rounded-xl text-gray-400 hover:text-blue-600"><Search size={16} /></button>
                    </div>
                  </td>
                </tr>
              )) : personnelList.map((user, i) => (
                <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/20 transition-all group animate-in slide-in-from-top-2">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-black text-xs shadow-lg shadow-blue-500/10">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">{user.name}</p>
                        <p className="text-[10px] text-gray-400 uppercase font-black">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-1">
                         <Building2 size={12} /> {user.department}
                      </p>
                      <span className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase">
                        <Shield size={10} /> {user.role.replace('_', ' ')}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm font-mono text-gray-400">
                    <div className="flex items-center gap-2">
                      <BadgeCheck size={14} className="text-emerald-500" /> {user.svcNo}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                     <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-500">
                       <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div> {user.status}
                     </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                      <button type="button" className="p-2.5 bg-gray-50 dark:bg-gray-900 rounded-xl text-gray-400 hover:text-blue-600 transition-all"><Search size={16} /></button>
                      <button type="button" onClick={() => removePersonnel(user.id)} className="p-2.5 bg-rose-50 dark:bg-rose-900/20 rounded-xl text-rose-500 hover:text-rose-600 transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL: Add New Staff Form */}
      {showAddStaffModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white dark:bg-gray-800 w-full max-w-xl rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
            <button type="button" onClick={() => setShowAddStaffModal(false)} className="absolute top-8 right-8 p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all"><X size={24} /></button>
            
            {isSuccess ? (
              <div className="text-center py-10 animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={48} />
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Registration Successful</h3>
                <p className="text-gray-500 dark:text-gray-400">Staff profile created and terminal access granted.</p>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-blue-600 text-white rounded-[1.5rem] shadow-xl shadow-blue-500/20">
                    <UserPlus size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black dark:text-white tracking-tight">Staff Registration</h3>
                    <p className="text-sm text-gray-500">Add personnel to terminal command directory</p>
                  </div>
                </div>

                <form onSubmit={handleRegisterStaff} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Official Name</label>
                      <input 
                        required 
                        type="text" 
                        value={staffData.name}
                        onChange={e => setStaffData({...staffData, name: e.target.value})}
                        className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none ring-1 ring-gray-200 dark:ring-gray-700 outline-none text-sm dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" 
                        placeholder="e.g. Sgt. Ibrahim Musa" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Official Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          required 
                          type="email" 
                          value={staffData.email}
                          onChange={e => setStaffData({...staffData, email: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none ring-1 ring-gray-200 dark:ring-gray-700 outline-none text-sm dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" 
                          placeholder="staff@ogiw.logistics.com" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Operational Role</label>
                      <select 
                        required 
                        value={staffData.role}
                        onChange={e => handleRoleChange(e.target.value as Role)}
                        className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none ring-1 ring-gray-200 dark:ring-gray-700 outline-none text-sm dark:text-white focus:ring-2 focus:ring-blue-500 transition-all"
                      >
                        <option value="">Select Station Role...</option>
                        <option value="super_admin">Super Administrator</option>
                        <option value="admin">Operations Admin</option>
                        <option value="entry_clerk">Entry Clerk (Gate/Initial Capture)</option>
                        <option value="doc_clerk">Documentation Clerk (Scheduling/TDO)</option>
                        <option value="inspection_clerk">Inspection Clerk (Examiner/Stacking)</option>
                        <option value="accounting">Accounting Officer</option>
                        <option value="exit_clerk">Exit Clerk</option>
                        <option value="security">Security Detail</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Command Department</label>
                      <div className="relative">
                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          readOnly 
                          type="text" 
                          value={staffData.department}
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-100 dark:bg-gray-800 border-none ring-1 ring-gray-200 dark:ring-gray-700 outline-none text-sm text-gray-500 cursor-not-allowed" 
                          placeholder="Auto-populated" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Service Number (SVC No)</label>
                      <div className="relative">
                        <BadgeCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="text" 
                          value={staffData.svcNo}
                          onChange={e => setStaffData({...staffData, svcNo: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none ring-1 ring-gray-200 dark:ring-gray-700 outline-none text-sm dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" 
                          placeholder="SVC-0000" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Direct Hotline / Phone</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                          type="tel" 
                          value={staffData.phone}
                          onChange={e => setStaffData({...staffData, phone: e.target.value})}
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none ring-1 ring-gray-200 dark:ring-gray-700 outline-none text-sm dark:text-white focus:ring-2 focus:ring-blue-500 transition-all" 
                          placeholder="+234..." 
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 pt-4">
                    <button type="button" onClick={() => setShowAddStaffModal(false)} className="flex-1 py-4 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 font-black rounded-2xl hover:bg-gray-200 transition-all uppercase text-[10px] tracking-widest">Cancel</button>
                    <button type="submit" className="flex-2 px-12 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center gap-2 uppercase text-[10px] tracking-widest">
                      <Save size={18} /> Register Personnel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Yard & Stacking Logic */}
      {showStoreModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl relative">
              <button type="button" onClick={() => setShowStoreModal(null)} className="absolute top-6 right-6 p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all"><X size={20} /></button>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-500/20"><LayoutGrid size={24} /></div>
                <div><h3 className="text-xl font-black dark:text-white">Stacking Assignment</h3><p className="text-sm text-gray-500">Inspection Clerk: Assign location for {showStoreModal}</p></div>
              </div>
              <div className="space-y-6">
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Terminal Zone</label>
                   <select id="stack-zone" className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 text-sm dark:text-white">
                      <option>Bonded Warehouse Area 1</option><option>Main Stack Row A</option><option>Bulk Cargo Bay 4</option><option>Reefer Plug Area</option>
                   </select>
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Stack/Slot ID</label>
                   <input type="text" id="slot-id" placeholder="e.g. SL-29A" className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-blue-500 text-sm dark:text-white" />
                 </div>
                 <button type="button" onClick={() => executeStore(showStoreModal!, "Bay 4 / Slot A2")} className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all">Confirm Physical Stacking</button>
              </div>
           </div>
        </div>
      )}

      {/* Clearance Logic */}
      {showClearanceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
           <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl relative">
              <button type="button" onClick={() => setShowClearanceModal(null)} className="absolute top-6 right-6 p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all"><X size={20} /></button>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-emerald-600 text-white rounded-2xl shadow-xl shadow-emerald-500/20"><ShieldCheck size={24} /></div>
                <div><h3 className="text-xl font-black dark:text-white">Clearance Process</h3><p className="text-sm text-gray-500">Documentation Clerk: Verify NCS Release for {showClearanceModal}</p></div>
              </div>
              <div className="space-y-6">
                 <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 flex items-center gap-3">
                   <CheckCircle size={20} className="text-emerald-500" />
                   <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">THC & Demurrage Settlement Verified</p>
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">NCS Release Reference (SGD-C No.)</label>
                   <input type="text" id="release-no" placeholder="e.g. NCS-RLS-2024-XXX" className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none ring-1 ring-gray-100 dark:ring-gray-700 focus:ring-2 focus:ring-emerald-500 text-sm dark:text-white font-mono" />
                 </div>
                 <button type="button" onClick={() => executeClearance(showClearanceModal!, "NCS-RLS-2024-AUTO")} className="w-full py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:bg-emerald-700 active:scale-95 transition-all">Issue Terminal Delivery Order (TDO)</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
