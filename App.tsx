import { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { LeadGenerator } from './pages/LeadGenerator';
import { Projects } from './pages/Projects';
import { CRM } from './pages/CRM';
import { PageManager } from './components/pages/PageManager';
import { DynamicPageView } from './components/pages/DynamicPageView';
import { useCustomPages } from './hooks/useCustomPages';

function App() {
  const [currentPath, setCurrentPath] = useState('dashboard');
  const [isPageManagerOpen, setIsPageManagerOpen] = useState(false);
  const { pages, isLoaded } = useCustomPages();

  const renderContent = () => {
    if (!isLoaded) {
      return (
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      );
    }

    switch (currentPath) {
      case 'dashboard':
        return <Dashboard />;
      case 'leads':
        return <LeadGenerator />;
      case 'projects':
        return <Projects />;
      case 'crm':
        return <CRM />;
      case 'documents':
      case 'workforce':
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Module en cours de développement</h2>
            <p className="text-slate-500 max-w-md">
              Le module {currentPath} est actuellement adapté aux normes marocaines de la construction. Revenez bientôt.
            </p>
          </div>
        );
      default: {
        const customPage = pages.find((p) => p.path === currentPath);
        if (customPage) {
          return <DynamicPageView page={customPage} />;
        }
        return <Dashboard />;
      }
    }
  };

  return (
    <>
      <Layout currentPath={currentPath} onNavigate={setCurrentPath} customPages={pages} onOpenPageManager={() => setIsPageManagerOpen(true)}>
        {renderContent()}
      </Layout>
      <PageManager isOpen={isPageManagerOpen} onClose={() => setIsPageManagerOpen(false)} />
    </>
  );
}

export default App;