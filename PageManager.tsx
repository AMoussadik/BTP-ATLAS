import { useState } from 'react';
import { Plus, Trash2, X, GripVertical, Settings } from 'lucide-react';
import type { CustomPage, CustomButton } from '../../types';
import { useCustomPages } from '../../hooks/useCustomPages';

interface PageManagerProps {
  isOpen: boolean;
  onClose: () => void;
}

const availlableIcons = [
  'Folder', 'FileText', 'Users', 'HardHat', 'Radar', 'Settings',
  'Mail', 'Calendar', 'BarChart', 'Package', 'Clipboard', 'Map'
];

export function PageManager({ isOpen, onClose }: PageManagerProps) {
  const { pages, createPage, deletePage, addButton, removeButton } = useCustomPages();
  const [newPageName, setNewPageName] = useState('');
  const [newPageIcon, setNewPageIcon] = useState('Folder');
  const [expandedPageId, setExpandedPageId] = useState<string | null>(null);
  const [newButtonLabel, setNewButtonLabel] = useState('');
  const [newButtonIcon, setNewButtonIcon] = useState('Click');

  const handleCreatePage = () => {
    if (!newPageName.trim()) return;
    const page = createPage(newPageName.trim(), newPageIcon);
    setExpandedPageId(page.id);
    setNewPageName('');
  };

  const handleAddButton = (pageId: string) => {
    if (!newButtonLabel.trim()) return;
    addButton(pageId, {
      label: newButtonLabel.trim(),
      icon: newButtonIcon,
      action: 'navigate',
    });
    setNewButtonLabel('');
  };

  const handleDeletePage = (pageId: string) => {
    if (confirm('Supprimer cette page et tous ses boutons ?')) {
      deletePage(pageId);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <Settings className="w-6 h-6 text-indigo-600" />
            <h2 className="text-xl font-bold text-slate-900">Gestionnaire de pages</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">Créer une nouvelle page</h3>
            <div className="flex gap-3">
              <input
                type="text"
                value={newPageName}
                onChange={(e) => setNewPageName(e.target.value)}
                placeholder="Nom de la page (ex: Devis, Clients...)"
                className="flex-1 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                onKeyDown={(e) => e.key === 'Enter' && handleCreatePage()}
              />
              <select
                value={newPageIcon}
                onChange={(e) => setNewPageIcon(e.target.value)}
                className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                {availlableIcons.map((icon) => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
              <button
                onClick={handleCreatePage}
                disabled={!newPageName.trim()}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                Créer
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-700">Pages existantes</h3>
            {pages.length === 0 && (
              <p className="text-sm text-slate-500 italic py-4 text-center bg-slate-50 rounded-lg">
                Aucune page personnalisée. Créez votre première page ci-dessus.
              </p>
            )}
            {pages.map((page) => (
              <div key={page.id} className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between p-4 bg-slate-50">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setExpandedPageId(expandedPageId === page.id ? null : page.id)}
                      className="p-1 hover:bg-slate-200 rounded transition-colors"
                    >
                      <GripVertical className="w-4 h-4 text-slate-400" />
                    </button>
                    <span className="font-bold text-slate-900">{page.name}</span>
                    <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded border border-slate-200">
                      /{page.path}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setExpandedPageId(expandedPageId === page.id ? null : page.id)}
                      className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                      {expandedPageId === page.id ? 'Réduire' : 'Gérer les boutons'}
                    </button>
                    <button
                      onClick={() => handleDeletePage(page.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {expandedPageId === page.id && (
                  <div className="p-4 bg-white border-t border-slate-100">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      Boutons de cette page
                    </h4>
                    <div className="space-y-2 mb-4">
                      {page.buttons.length === 0 && (
                        <p className="text-sm text-slate-400 italic py-2">Aucun bouton pour le moment.</p>
                      )}
                      {page.buttons.map((button) => (
                        <div key={button.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{button.icon}</span>
                            <span className="text-sm font-medium text-slate-700">{button.label}</span>
                          </div>
                          <button
                            onClick={() => removeButton(page.id, button.id)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-slate-100 pt-4">
                      <h5 className="text-xs font-semibold text-slate-500 mb-2">Ajouter un bouton</h5>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newButtonLabel}
                          onChange={(e) => setNewButtonLabel(e.target.value)}
                          placeholder="Nom du bouton (ex: Créer devis)"
                          className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                          onKeyDown={(e) => e.key === 'Enter' && handleAddButton(page.id)}
                        />
                        <select
                          value={newButtonIcon}
                          onChange={(e) => setNewButtonIcon(e.target.value)}
                          className="border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                          {availlableIcons.map((icon) => (
                            <option key={icon} value={icon}>{icon}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleAddButton(page.id)}
                          disabled={!newButtonLabel.trim()}
                          className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          Ajouter
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
