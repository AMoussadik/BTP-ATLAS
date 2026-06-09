import { Sidebar } from './Sidebar';
import { Header } from './Header';
import type { CustomPage } from '../../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
  customPages: CustomPage[];
  onOpenPageManager: () => void;
}

export function Layout({ children, currentPath, onNavigate, customPages, onOpenPageManager }: LayoutProps) {
  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      <div className="hidden lg:block">
        <Sidebar currentPath={currentPath} onNavigate={onNavigate} customPages={customPages} onOpenPageManager={onOpenPageManager} />
      </div>
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header onOpenPageManager={onOpenPageManager} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
