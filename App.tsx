
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { ThemeProvider } from './components/ThemeContext';
import { DashboardHome } from './components/pages/DashboardHome';
import { TradeView } from './components/pages/TradeView';
import { FinanceView } from './components/pages/FinanceView';
import { SettingsView } from './components/pages/SettingsView';
import { ProfileView } from './components/pages/ProfileView';
import { AboutView } from './components/pages/AboutView';
import { CoreView } from './components/pages/CoreView';
import { Auth } from './components/pages/Auth';
import { ExaminationScheduleView } from './components/pages/ExaminationScheduleView';
import { ExaminationStatusView } from './components/pages/ExaminationStatusView';
import { ExaminationIntegrityView } from './components/pages/ExaminationIntegrityView';
import { ExaminationOfficersView } from './components/pages/ExaminationOfficersView';
import { ExaminationNoticesView } from './components/pages/ExaminationNoticesView';
import { DocumentsCCVOView } from './components/pages/DocumentsCCVOView';
import { DocumentsInvoiceView } from './components/pages/DocumentsInvoiceView';
import { DocumentsBillOfLadingView } from './components/pages/DocumentsBillOfLadingView';
import { DocumentsSGDView } from './components/pages/DocumentsSGDView';
import { DocumentsTDOView } from './components/pages/DocumentsTDOView';
import { DocumentsTransloadingView } from './components/pages/DocumentsTransloadingView';
import { TransitTransloadingView } from './components/pages/TransitTransloadingView';
import { OperationsCaptureHandoverView } from './components/pages/OperationsCaptureHandoverView';
import { OperationsParkingView } from './components/pages/OperationsParkingView';
import { TransactionPaymentView } from './components/pages/TransactionPaymentView';
import { TransactionHistoryView } from './components/pages/TransactionHistoryView';
import { TransactionPendingPaymentsView } from './components/pages/TransactionPendingPaymentsView';
import { SIDEBAR_DATA } from './constants';
import { Role } from './types';
import { ShieldAlert, ChevronLeft } from 'lucide-react';

const hasAccess = (path: string, role: Role): boolean => {
  if (role === 'super_admin') return true;

  const findItem = (items: any[]): any => {
    for (const item of items) {
      if (item.path === path) return item;
      if (item.children) {
        for (const group of item.children) {
          const found = findItem(group.items);
          if (found) return found;
        }
      }
    }
    return null;
  };

  if (['home', 'dashboard', 'about', 'profile', 'logout'].includes(path) || path.startsWith('profile/')) {
    return true;
  }

  // Handle settings specifically as they might have nested paths not exact-matching
  if (path.startsWith('settings')) {
    const rootSettings = SIDEBAR_DATA.find(i => i.id === 'settings-root');
    if (rootSettings && rootSettings.allowedRoles && rootSettings.allowedRoles.includes(role)) {
       return true;
    }
  }

  const item = findItem(SIDEBAR_DATA);
  if (!item) return true;
  return item.allowedRoles ? item.allowedRoles.includes(role) : true;
};

const PageContent = ({ activePath, userRole }: { activePath: string, userRole: Role }) => {
  const getBreadcrumbs = () => activePath.split('/').filter(Boolean).map(s => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' '));
  const breadcrumbs = getBreadcrumbs();

  if (!hasAccess(activePath, userRole)) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center animate-in fade-in zoom-in-95">
        <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-full mb-6 text-red-600">
          <ShieldAlert size={64} />
        </div>
        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">Access Restricted</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8 font-medium">Your current command role (<strong>{userRole}</strong>) does not have clearance for the <strong>{activePath}</strong> operation module.</p>
        <button type="button" onClick={() => window.history.back()} className="px-8 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-black text-xs uppercase tracking-widest transition-all hover:scale-105 flex items-center gap-2">
          <ChevronLeft size={18} /> Return to Operations
        </button>
      </div>
    );
  }

  const renderContent = () => {
    switch (activePath) {
      case 'home':
      case 'dashboard': return <DashboardHome />;
      case 'about': return <AboutView />;
      case 'examination/schedule': return <ExaminationScheduleView />;
      case 'examination/status': return <ExaminationStatusView />;
      case 'examination/integrity': return <ExaminationIntegrityView />;
      case 'examination/officers': return <ExaminationOfficersView />;
      case 'examination/notices': return <ExaminationNoticesView />;
      case 'documents/ccvo': return <DocumentsCCVOView />;
      case 'documents/invoice': return <DocumentsInvoiceView />;
      case 'documents/bill-of-lading': return <DocumentsBillOfLadingView />;
      case 'documents/sgd': return <DocumentsSGDView />;
      case 'documents/tdo': return <DocumentsTDOView />;
      case 'documents/transloading-doc': return <DocumentsTransloadingView />;
      case 'transit/transloading': return <TransitTransloadingView />;
      case 'operations/capture-items':
      case 'operations/handover-takeover':
      case 'operations/landing-certificate':
      case 'operations/application-form': return <OperationsCaptureHandoverView activePath={activePath} />;
      case 'operations/assign-parking': return <OperationsParkingView />;
      case 'finance/payment': return <TransactionPaymentView />;
      case 'finance/history': return <TransactionHistoryView />;
      case 'finance/pending': return <TransactionPendingPaymentsView />;
      case 'inventory':
      case 'users': return <CoreView activePath={activePath} />;
      default:
        if (activePath.startsWith('trade/')) return <TradeView key={activePath} type={activePath} />;
        if (activePath.startsWith('finance/')) return <FinanceView />;
        if (activePath.startsWith('settings')) return <SettingsView activePath={activePath} />;
        if (activePath.startsWith('profile')) return <ProfileView activePath={activePath} />;
        return (
          <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 p-16 text-center animate-in fade-in zoom-in-95 duration-500 shadow-sm">
             <div className="w-20 h-20 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
               <ShieldAlert className="text-gray-300" size={40} />
             </div>
             <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-2 tracking-tight uppercase tracking-widest">{breadcrumbs[breadcrumbs.length - 1] || 'Module'}</h2>
             <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto font-medium">This functional module for Only God Is Wise Nig Ltd terminal operations is currently being deployed.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="p-6 md:p-10 space-y-8">
        <div className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 print:hidden">
          <span className="hover:text-blue-500 cursor-pointer transition-colors" onClick={() => window.history.pushState(null, '', '/dashboard')}>Only God Logistics</span>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <span className="opacity-30">/</span>
              <span className={idx === breadcrumbs.length - 1 ? 'text-blue-600 dark:text-blue-400' : 'hover:text-gray-600 transition-colors cursor-pointer'}>
                {crumb}
              </span>
            </React.Fragment>
          ))}
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

const App = () => {
  const [activePath, setActivePath] = useState(() => window.location.pathname.substring(1) || 'login');
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('isAuthenticated') === 'true');
  const [userRole, setUserRole] = useState<Role>((localStorage.getItem('userRole') as Role) || '');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handlePopState = () => setActivePath(window.location.pathname.substring(1) || (isAuthenticated ? 'home' : 'login'));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isAuthenticated]);

  useEffect(() => {
    const publicPaths = ['login', 'admin-login', 'staff-login', 'setup-password'];
    const isPublic = publicPaths.some(p => activePath.startsWith(p));
    
    if (!isAuthenticated && !isPublic) {
      window.history.replaceState(null, '', '/login');
      setActivePath('login');
    } else if (isAuthenticated && (isPublic || activePath === '')) {
      const target = (userRole === 'admin' || userRole === 'super_admin') ? 'home' : 'dashboard';
      window.history.replaceState(null, '', `/${target}`);
      setActivePath(target);
    }
  }, [isAuthenticated, activePath, userRole]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavigate = (path: string) => {
    if (path === 'logout') {
      localStorage.clear();
      setIsAuthenticated(false);
      setUserRole('');
      window.history.pushState(null, '', '/login');
      setActivePath('login');
      return;
    }
    window.history.pushState(null, '', `/${path}`);
    setActivePath(path);
    if (isMobile) setIsSidebarOpen(false);
  };

  const handleLogin = (role: Role) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userRole', role);
    setUserRole(role);
    setIsAuthenticated(true);
  };

  return (
    <ThemeProvider>
      {!isAuthenticated && !activePath.startsWith('setup-password') ? (
        <Auth onLogin={handleLogin} currentPath={activePath} />
      ) : !isAuthenticated && activePath.startsWith('setup-password') ? (
        <Auth onLogin={handleLogin} currentPath={activePath} />
      ) : (
        <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
          <Sidebar 
            isOpen={isSidebarOpen} 
            activePath={activePath} 
            onNavigate={handleNavigate} 
            isMobile={isMobile} 
            onClose={() => setIsSidebarOpen(false)} 
            userRole={userRole} 
          />
          
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
            <Navbar 
              onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
              activePath={activePath} 
              onNavigate={handleNavigate} 
            />
            
            <main className="flex-1 overflow-y-auto scrollbar-hide">
              <PageContent activePath={activePath} userRole={userRole} />
            </main>
          </div>

          {isMobile && isSidebarOpen && (
            <div 
              className="fixed inset-0 bg-black/40 z-[55] backdrop-blur-[2px] lg:hidden animate-in fade-in duration-300" 
              onClick={() => setIsSidebarOpen(false)} 
            />
          )}
        </div>
      )}
    </ThemeProvider>
  );
};

export default App;
