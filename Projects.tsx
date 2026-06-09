import { Plus, MoreVertical, MapPin } from 'lucide-react';
import type { Project } from '../types';

const mockProjects: Project[] = [
  {
    id: 'PRJ-24-01',
    name: 'Extension Technopark',
    location: 'Casablanca',
    budget: 45000000,
    spent: 32000000,
    status: 'in_progress',
    progress: 75,
    startDate: '2023-09-01',
    endDate: '2024-08-30'
  },
  {
    id: 'PRJ-24-02',
    name: 'Villas de Luxe "Les Oliviers"',
    location: 'Marrakech',
    budget: 28000000,
    spent: 5000000,
    status: 'planning',
    progress: 15,
    startDate: '2024-06-01',
    endDate: '2025-12-15'
  },
  {
    id: 'PRJ-23-45',
    name: 'Rénovation Bâtiment Administratif',
    location: 'Rabat',
    budget: 12000000,
    spent: 11800000,
    status: 'completed',
    progress: 100,
    startDate: '2023-02-15',
    endDate: '2024-01-30'
  },
  {
    id: 'PRJ-24-05',
    name: 'Pont Construction N1',
    location: 'Tanger',
    budget: 85000000,
    spent: 45000000,
    status: 'on_hold',
    progress: 40,
    startDate: '2023-11-01',
    endDate: '2025-05-30'
  }
];

export function Projects() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const columns = [
    { status: 'planning', label: 'Planification', accent: 'bg-slate-500' },
    { status: 'in_progress', label: 'En cours', accent: 'bg-blue-500' },
    { status: 'on_hold', label: 'Arrêt', accent: 'bg-red-500' },
    { status: 'completed', label: 'Livré', accent: 'bg-emerald-500' },
  ];

  const getCardAccent = (status: Project['status']) => {
    switch (status) {
      case 'completed': return 'border-l-emerald-500';
      case 'in_progress': return 'border-l-blue-500';
      case 'on_hold': return 'border-l-red-500';
      case 'planning': return 'border-l-slate-500';
      default: return 'border-l-transparent';
    }
  };

  return (
    <div className="space-y-4 h-[calc(100vh-140px)] flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Chantiers</h1>
          <p className="text-sm text-slate-500">Planifiez, pilotez et suivez vos projets de construction.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Nouveau chantier
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50">
        {columns.map((column) => {
          const columnProjects = mockProjects.filter((project) => project.status === column.status);
          return (
            <div key={column.status} className="flex w-1/4 flex-col border-r border-slate-200 last:border-r-0 bg-white">
              <div className="flex items-center justify-between p-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${column.accent}`}></span>
                  <span className="font-semibold text-sm text-slate-700">{column.label}</span>
                </div>
                <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-0.5 rounded-full">{columnProjects.length}</span>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
                {columnProjects.map((project) => (
                  <div key={project.id} className={`group bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all border-l-4 cursor-pointer ${getCardAccent(project.status)}`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded border border-slate-100">{project.id}</span>
                      <button className="text-slate-300 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 leading-tight mb-3 group-hover:text-indigo-600 transition-colors">{project.name}</h3>
                    
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {project.location}
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">Avancement</span>
                        <span className="font-bold text-slate-700">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full ${project.status === 'on_hold' ? 'bg-amber-500' : project.progress === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`} 
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-50 flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-400 uppercase font-medium">Budget</span>
                        <span className="text-xs font-bold text-slate-700">{formatCurrency(project.budget)}</span>
                      </div>
                      <div className="flex flex-col text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-medium">Dépensé</span>
                        <span className={`text-xs font-bold ${project.spent > project.budget ? 'text-red-600' : 'text-slate-700'}`}>
                          {formatCurrency(project.spent)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                {columnProjects.length === 0 && (
                  <div className="text-center py-6 text-xs text-slate-400 italic">Aucun projet</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
