import { LayoutDashboard, HardHat, Radar, FileText, Users, Settings, LogOut, Building2, FolderOpen } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { CustomPage } from '../../types';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  customPages: CustomPage[];
  onOpenPageManager: () => void;
}

const navigation = [
  { name: 'Tableau de bord', path: 'dashboard', icon: LayoutDashboard },
  { name: 'Prospection', path: 'leads', icon: Radar },
  { name: 'Prospection', path: 'leads', icon: Radar },
  { name: 'Chantiers', path: 'projects', icon: HardHat },
  { name: 'CRM & Clients', path: 'crm', icon: Users },
  { name: 'Factures & Appels', path: 'documents', icon: FileText },
  { name: 'Équipe', path: 'workforce', icon: Users },
];

export function Sidebar({ currentPath, onNavigate, customPages, onOpenPageManager }: SidebarProps) {
  const allPages = [...customPages];
  
  return (
    <div className="flex h-full w-64 flex-col bg-slate-900 text-white">
      <div className="flex h-16 items-center gap-3 px-6 border-b border-slate-800">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500">
          <Building2 className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight">BTP Atlas</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.name}
                onClick={() => onNavigate(item.path)}
                className={cn(
                  isActive
                    ? 'bg-emerald-600/10 text-emerald-400'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white',
                  'group flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors'
                )}
              >
                <Icon
                  className={cn(
                    isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-white',
                    'h-5 w-5 shrink-0'
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </button>
            );
          })}
          
          {allPages.map((page) => {
            const isActive = currentPath === page.path;
            return (
              <button
                key={page.id}
                onClick={() => onNavigate(page.path)}
                className={cn(
                  isActive
                    ? 'bg-indigo-600/10 text-indigo-400'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white',
                  'group flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors'
                )}
              >
                <FolderOpen
                  className={cn(
                    isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-white',
                    'h-5 w-5 shrink-0'
                  )}
                  aria-hidden="true"
                />
                {page.name}
              </button>
            );
          })}
        </nav>
      </div>
      
      <div className="border-t border-slate-800 p-4 space-y-2">
        <button
          onClick={onOpenPageManager}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-indigo-400 hover:bg-slate-800 hover:text-indigo-300 transition-colors"
        >
          <Settings className="h-5 w-5" />
          Gérer les pages
        </button>
        <button className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-red-400 hover:bg-slate-800 hover:text-red-300 transition-colors">
          <LogOut className="h-5 w-5 text-red-400/70" />
          Déconnexion
        </button>
      </div>
    </div>
  );
}
