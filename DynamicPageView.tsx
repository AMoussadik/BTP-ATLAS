import type { CustomPage, CustomButton } from '../../types';

interface DynamicPageViewProps {
  page: CustomPage;
}

export function DynamicPageView({ page }: DynamicPageViewProps) {
  const sortedButtons = [...page.buttons].sort((a, b) => a.order - b.order);

  const handleButtonClick = (button: CustomButton) => {
    switch (button.action) {
      case 'alert':
        alert(`Action: ${button.label}\nPage: ${page.name}`);
        break;
      case 'navigate':
      default:
        alert(`Navigation simulée vers: ${button.label}`);
        break;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{page.name}</h1>
        <p className="text-sm text-slate-500 mt-1">
          Page personnalisée • {page.buttons.length} bouton{page.buttons.length !== 1 ? 's' : ''}
        </p>
      </div>

      {sortedButtons.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sortedButtons.map((button) => (
            <button
              key={button.id}
              onClick={() => handleButtonClick(button)}
              className="flex flex-col items-center justify-center gap-3 p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-indigo-300 hover:bg-indigo-50/50 transition-all group"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">
                {button.icon || '🔘'}
              </span>
              <span className="text-sm font-semibold text-slate-700 group-hover:text-indigo-700 text-center leading-tight">
                {button.label}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-slate-200 border-dashed">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-lg font-semibold text-slate-700 mb-2">Aucun bouton configuré</h3>
          <p className="text-slate-500 max-w-md mx-auto">
            Cliquez sur <strong>Gérer les pages</strong> dans la barre latérale pour ajouter des boutons à cette page.
          </p>
        </div>
      )}
    </div>
  );
}
