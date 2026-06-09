import { Bell, Search, Menu, Settings } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
  onOpenPageManager?: () => void;
}

export function Header({ onMenuClick, onOpenPageManager }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex flex-1 items-center gap-4">
        <button
          type="button"
          className="text-slate-500 hover:text-slate-700 lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-6 w-6" />
        </button>
        <div className="flex w-full max-w-md items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher chantiers, appels, clients..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
      </div>
      
        <div className="flex items-center gap-4">
          {onOpenPageManager && (
            <button
              onClick={onOpenPageManager}
              className="hidden md:flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors border border-indigo-200"
            >
              <Settings className="w-3.5 h-3.5" />
              Pages
            </button>
          )}
          <button className="relative rounded-full p-1.5 text-slate-500 hover:bg-slate-100 transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 flex h-2 w-2 rounded-full bg-red-500"></span>
          </button>
        <div className="hidden sm:block h-8 w-px bg-slate-200"></div>
        <div className="flex items-center gap-3">
          <img
            className="h-8 w-8 rounded-full object-cover border border-slate-200"
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="User avatar"
          />
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-700">Ahmed B.</p>
            <p className="text-xs text-slate-500">Directeur Général</p>
          </div>
        </div>
      </div>
    </header>
  );
}
