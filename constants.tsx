
import React from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Truck, 
  CreditCard, 
  Settings, 
  User, 
  ShieldCheck,
  Calendar,
  AlertCircle,
  Users,
  FileCheck,
  Package,
  MapPin,
  History,
  ArrowRightLeft,
  Building2,
  Box,
  ClipboardList,
  FileText,
  Bell,
  Anchor,
  ShieldAlert,
  Calculator,
  Info,
  UserPlus,
  DollarSign
} from 'lucide-react';
import { SidebarItem } from './types';

export const SIDEBAR_DATA: SidebarItem[] = [
  {
    id: 'dashboard',
    title: 'Command Center',
    path: 'dashboard',
    icon: <LayoutDashboard size={20} />,
    allowedRoles: ['admin', 'super_admin', 'accounting', 'doc_clerk', 'entry_clerk', 'inspection_clerk']
  },
  {
    id: 'operations-group',
    title: 'Gate Operations',
    path: 'operations',
    icon: <Truck size={20} />,
    children: [
      {
        title: 'Entry & Capture',
        items: [
          { id: 'op-capture', title: 'Capture Items', path: 'operations/capture-items', icon: <Package size={18} />, allowedRoles: ['admin', 'super_admin', 'entry_clerk'] },
          { id: 'op-handover', title: 'Handover Protocol', path: 'operations/handover-takeover', icon: <ShieldCheck size={18} />, allowedRoles: ['admin', 'super_admin', 'entry_clerk', 'security'] },
          { id: 'op-landing', title: 'Landing Certificate', path: 'operations/landing-certificate', icon: <FileCheck size={18} />, allowedRoles: ['admin', 'super_admin', 'entry_clerk'] },
          { id: 'op-app', title: 'Application Form', path: 'operations/application-form', icon: <FileText size={18} />, allowedRoles: ['admin', 'super_admin', 'entry_clerk'] },
          { id: 'op-parking', title: 'Yard Stacking', path: 'operations/assign-parking', icon: <MapPin size={18} />, allowedRoles: ['admin', 'super_admin', 'inspection_clerk'] }
        ]
      }
    ]
  },
  {
    id: 'examination',
    title: 'Examinations',
    path: 'examination',
    icon: <Search size={20} />,
    children: [
      {
        title: 'Inspection Ops',
        items: [
          { id: 'ex-schedule', title: 'Exam Schedule', path: 'examination/schedule', icon: <Calendar size={18} />, allowedRoles: ['admin', 'super_admin', 'doc_clerk', 'inspection_clerk'] },
          { id: 'ex-status', title: 'Progress Tracker', path: 'examination/status', icon: <ClipboardList size={18} />, allowedRoles: ['admin', 'super_admin', 'inspection_clerk', 'doc_clerk'] },
          { id: 'ex-integrity', title: 'Seal Verification', path: 'examination/integrity', icon: <ShieldCheck size={18} />, allowedRoles: ['admin', 'super_admin', 'inspection_clerk'] },
          { id: 'ex-officers', title: 'NCS Officers', path: 'examination/officers', icon: <Users size={18} />, allowedRoles: ['admin', 'super_admin', 'inspection_clerk'] },
          { id: 'ex-notices', title: 'Exam Notices', path: 'examination/notices', icon: <Bell size={18} />, allowedRoles: ['admin', 'super_admin', 'inspection_clerk', 'doc_clerk'] }
        ]
      }
    ]
  },
  {
    id: 'documentation-group',
    title: 'Digital Documentation',
    path: 'documents',
    icon: <FileText size={20} />,
    children: [
      {
        title: 'Trade Compliance',
        items: [
          { id: 'doc-ccvo', title: 'CCVO Portal', path: 'documents/ccvo', icon: <FileText size={18} />, allowedRoles: ['admin', 'super_admin', 'doc_clerk'] },
          { id: 'doc-bl', title: 'Bill of Lading', path: 'documents/bill-of-lading', icon: <Anchor size={18} />, allowedRoles: ['admin', 'super_admin', 'doc_clerk'] },
          { id: 'doc-sgd', title: 'SGD Tracker', path: 'documents/sgd', icon: <ShieldAlert size={18} />, allowedRoles: ['admin', 'super_admin', 'doc_clerk'] },
          { id: 'doc-trans', title: 'Transloading Permit', path: 'documents/transloading-doc', icon: <ArrowRightLeft size={18} />, allowedRoles: ['admin', 'super_admin', 'doc_clerk', 'entry_clerk'] }
        ]
      }
    ]
  },
  {
    id: 'finance',
    title: 'Accounts & Billing',
    path: 'finance',
    icon: <CreditCard size={20} />,
    children: [
      {
        title: 'Settlements',
        items: [
          { id: 'fin-invoice', title: 'THC Invoicing', path: 'documents/invoice', icon: <Calculator size={18} />, allowedRoles: ['admin', 'super_admin', 'accounting', 'doc_clerk'] },
          { id: 'fin-pay', title: 'Process Payment', path: 'finance/payment', icon: <CreditCard size={18} />, allowedRoles: ['admin', 'super_admin', 'accounting'] },
          { id: 'fin-pending', title: 'Outstanding Debt', path: 'finance/pending', icon: <AlertCircle size={18} />, allowedRoles: ['admin', 'super_admin', 'accounting'] },
          { id: 'fin-hist', title: 'Revenue Audit', path: 'finance/history', icon: <History size={18} />, allowedRoles: ['admin', 'super_admin', 'accounting'] }
        ]
      }
    ]
  },
  {
    id: 'transit',
    title: 'Transit & Exit',
    path: 'transit',
    icon: <Truck size={20} />,
    children: [
      {
        title: 'Final Release',
        items: [
          { id: 'tr-trans', title: 'Transloading Flow', path: 'transit/transloading', icon: <ArrowRightLeft size={18} />, allowedRoles: ['admin', 'super_admin', 'doc_clerk', 'inspection_clerk'] },
          { id: 'doc-tdo', title: 'Exit Order (TDO)', path: 'documents/tdo', icon: <FileCheck size={18} />, allowedRoles: ['admin', 'super_admin', 'exit_clerk', 'doc_clerk', 'inspection_clerk'] }
        ]
      }
    ]
  },
  {
    id: 'management-group',
    title: 'Terminal Management',
    path: 'management',
    icon: <Building2 size={20} />,
    children: [
      {
        title: 'Core Administration',
        items: [
          { id: 'mgt-personnel', title: 'Personnel Dir.', path: 'users', icon: <Users size={18} />, allowedRoles: ['admin', 'super_admin', 'entry_clerk', 'doc_clerk'] },
          { id: 'mgt-inventory', title: 'Unit Inventory', path: 'inventory', icon: <Box size={18} />, allowedRoles: ['admin', 'super_admin', 'doc_clerk', 'entry_clerk'] }
        ]
      },
      {
        title: 'Terminal Config',
        items: [
          { id: 'mgt-about', title: 'System Info', path: 'about', icon: <Info size={18} />, allowedRoles: ['admin', 'super_admin', 'doc_clerk', 'entry_clerk', 'inspection_clerk', 'accounting'] }
        ]
      }
    ]
  },
  {
    id: 'settings-root',
    title: 'Terminal Settings',
    path: 'settings',
    icon: <Settings size={20} />,
    allowedRoles: ['admin', 'super_admin', 'entry_clerk', 'doc_clerk', 'inspection_clerk', 'accounting'],
    children: [
      {
        title: 'System Preferences',
        items: [
          { id: 'set-staff', title: 'Staff Onboarding', path: 'settings/staff', icon: <UserPlus size={18} />, allowedRoles: ['admin', 'super_admin', 'entry_clerk'] },
          { id: 'set-billing', title: 'Billing & Rates', path: 'settings/billing', icon: <DollarSign size={18} />, allowedRoles: ['admin', 'super_admin', 'entry_clerk'] }
        ]
      }
    ]
  },
  {
    id: 'profile-root',
    title: 'My Profile',
    path: 'profile',
    icon: <User size={20} />,
    allowedRoles: ['admin', 'super_admin', 'entry_clerk', 'doc_clerk', 'inspection_clerk', 'accounting', 'exit_clerk', 'security']
  }
];
