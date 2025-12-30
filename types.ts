
export type Role = 
  | 'super_admin'
  | 'admin' 
  | 'entry_clerk' 
  | 'doc_clerk' 
  | 'inspection_clerk' 
  | 'accounting' 
  | 'exit_clerk' 
  | 'security' 
  | '';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: Role;
  department?: string;
  svcNo: string;
  avatar?: string;
}

export interface SidebarItem {
  id: string;
  title: string;
  path: string;
  icon: any;
  allowedRoles?: Role[];
  children?: {
    title: string;
    items: SidebarItem[];
  }[];
}
