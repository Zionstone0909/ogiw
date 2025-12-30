
import React, { useState, useEffect } from 'react';
import { SIDEBAR_DATA } from '../constants';
import { SidebarItem, Role } from '../types';
import { ChevronDown, ChevronRight, LogOut, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  activePath: string;
  onNavigate: (path: string) => void;
  isMobile: boolean;
  onClose: () => void;
  userRole: Role;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  activePath, 
  onNavigate, 
  isMobile, 
  onClose,
  userRole 
}) => {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});

  // Synchronize expanded groups with the active path
  useEffect(() => {
    const newExpanded: Record<string, boolean> = { ...expandedGroups };
    let changed = false;

    SIDEBAR_DATA.forEach(item => {
      if (item.children) {
        // Check if any child item matches the current active path or if the parent is root of path
        const isChildActive = item.children.some(group => 
          group.items.some(child => activePath === child.path || activePath.startsWith(child.path + '/'))
        );
        const isParentActive = activePath.startsWith(item.path + '/');
        
        if ((isChildActive || isParentActive) && !newExpanded[item.id]) {
          newExpanded[item.id] = true;
          changed = true;
        }
      }
    });

    if (changed) {
      setExpandedGroups(newExpanded);
    }
  }, [activePath]);

  const toggleGroup = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setExpandedGroups(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const hasAccess = (item: SidebarItem) => {
    if (userRole === 'super_admin') return true;
    if (!item.allowedRoles) return true;
    return item.allowedRoles.includes(userRole);
  };

  const renderItem = (item: SidebarItem) => {
    if (!hasAccess(item)) return null;

    const isExactActive = activePath === item.path;
    const isDeepActive = activePath.startsWith(item.path + '/');
    const isActive = isExactActive || isDeepActive;
    const isExpanded = !!expandedGroups[item.id];

    if (item.children) {
      return (
        <div key={item.id} className="mb-1">
          <button
            type="button"
            onClick={(e) => toggleGroup(e, item.id)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group relative z-10 ${
              isActive 
                ? 'bg-blue-50/80 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 font-bold' 
                : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800/50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                {item.icon}
              </div>
              <span className="text-sm tracking-tight">{item.title}</span>
            </div>
            <div className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
              <ChevronDown size={16} className="opacity-50" />
            </div>
          </button>
          
          {isExpanded && (
            <div className="ml-4 mt-1 space-y-4 border-l-2 border-gray-100 dark:border-gray-800 pl-4 animate-in slide-in-from-top-1 duration-200">
              {item.children.map((group, idx) => (
                <div key={`${item.id}-group-${idx}`} className="pt-2">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 font-black mb-2 ml-2">
                    {group.title}
                  </p>
                  <div className="space-y-1">
                    {group.items.map(subItem => {
                      if (!hasAccess(subItem)) return null;
                      const isSubActive = activePath === subItem.path;
                      return (
                        <button
                          key={subItem.id}
                          type="button"
                          onClick={() => onNavigate(subItem.path)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-all ${
                            isSubActive
                              ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400 font-black shadow-sm'
                              : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 hover:translate-x-1'
                          }`}
                        >
                          <span className={`flex-shrink-0 ${isSubActive ? 'text-blue-500' : 'text-gray-400'}`}>
                            {subItem.icon}
                          </span>
                          <span className="truncate">{subItem.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onNavigate(item.path)}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition-all duration-200 group ${
          isActive 
            ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-500/25' 
            : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
        }`}
      >
        <div className={`transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
          {item.icon}
        </div>
        <span className="text-sm tracking-tight">{item.title}</span>
      </button>
    );
  };

  return (
    <aside 
      className={`fixed lg:static inset-y-0 left-0 z-[60] w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ease-in-out flex flex-col shadow-2xl lg:shadow-none ${
        isOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 lg:hidden'
      }`}
    >
      <div className="h-20 flex-shrink-0 flex items-center justify-between px-6 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20">
            G
          </div>
          <div className="leading-none">
            <span className="text-lg font-black text-gray-900 dark:text-white tracking-tighter">LogiTrack</span>
            <p className="text-[8px] font-black text-blue-500 uppercase tracking-widest mt-0.5">Terminal Pro</p>
          </div>
        </div>
        {isMobile && (
          <button 
            type="button"
            onClick={onClose} 
            className="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 scrollbar-hide space-y-1">
        {SIDEBAR_DATA.map(renderItem)}
      </div>

      <div className="p-4 flex-shrink-0 border-t border-gray-100 dark:border-gray-800 space-y-2">
        <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 rounded-2xl mb-2">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Terminal Active</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <p className="text-[10px] font-bold dark:text-white">Port Gateway 04</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('logout')}
          className="w-full flex items-center gap-3 px-4 py-3 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/10 rounded-xl transition-all font-black text-xs uppercase tracking-widest"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};
