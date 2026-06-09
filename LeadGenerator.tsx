import { useState } from 'react';
import { Search, Filter, Radar, Building, Briefcase, MapPin, Calendar, ExternalLink, ThumbsUp, ThumbsDown } from 'lucide-react';
import type { Lead } from '../types';

const mockLeads: Lead[] = [
  {
    id: 'L-2024-001',
    title: "Construction du Centre Hospitalier Régional",
    description: "Travaux complets pour le nouvel hôpital régional incluant tous les travaux architecturaux, structuraux et de finition.",
    source: 'marches_publics',
    estimatedValue: 120000000,
    location: 'Marrakech',
    matchScore: 94,
    status: 'new',
    publishDate: '2024-05-10',
    deadline: '2024-06-15'
  },
  {
    id: 'L-2024-002',
    title: 'Résidentiel "Oasis"',
    description: "Développement privé de 12 villas de luxe et d'un centre communautaire. Projet clé en main.",
    source: 'private_sector',
    estimatedValue: 45000000,
    location: 'Bouskoura, Casablanca',
    matchScore: 88,
    status: 'evaluating',
    publishDate: '2024-05-12',
    deadline: '2024-05-30'
  },
  {
    id: 'L-2024-003',
    title: 'Extension Autoroutière Segment C',
    description: "Terrassements, fondations routières et pavage pour un tronçon d'autoroute de 15 km.",
    source: 'marches_publics',
    estimatedValue: 210000000,
    location: 'Agadir - Tiznit',
    matchScore: 62,
    status: 'new',
    publishDate: '2024-05-01',
    deadline: '2024-06-05'
  }
];

export function LeadGenerator() {
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-700 bg-emerald-100 ring-emerald-600/20';
    if (score >= 75) return 'text-blue-700 bg-blue-100 ring-blue-600/20';
    if (score >= 50) return 'text-amber-700 bg-amber-100 ring-amber-600/20';
    return 'text-red-700 bg-red-100 ring-red-600/20';
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('fr-MA', {
      style: 'currency',
      currency: 'MAD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Prospection intelligente</h1>
          <p className="text-sm text-slate-500">Génération de leads via IA à partir de sources publiques et privées.</p>
        </div>
        <button 
          onClick={handleScan}
          disabled={isScanning}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-70"
        >
          <Radar className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
          {isScanning ? 'Analyse des marchés publics...' : 'Rechercher des appels'}
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 focus-within:ring-2 focus-within:ring-emerald-500">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher par titre, ville..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
          <Filter className="h-4 w-4" />
          Filtres
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {mockLeads.map((lead) => (
          <div key={lead.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-600 bg-slate-100">
                      {lead.source === 'marches_publics' ? <Building className="w-3 h-3" /> : <Briefcase className="w-3 h-3" />}
                      {lead.source === 'marches_publics' ? 'Marché public' : 'Secteur privé'}
                    </span>
                    <span className="text-xs text-slate-400">ID: {lead.id}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 mb-1">{lead.title}</h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{lead.description}</p>
                
                <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {lead.location}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                    {formatCurrency(lead.estimatedValue)}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                     Date limite : <span className="text-red-600 font-medium">{lead.deadline}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-start lg:items-end justify-between border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6">
                <div className="flex flex-col items-center mb-4 lg:mb-0">
                  <div className="text-xs text-slate-500 font-medium mb-1">Correspondance IA</div>
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-lg font-bold ring-1 ring-inset ${getScoreColor(lead.matchScore)}`}>
                    {lead.matchScore}%
                  </span>
                </div>
                
                <div className="flex items-center gap-2 w-full lg:w-auto">
                  <button className="flex-1 lg:flex-none flex items-center justify-center gap-1.5 bg-white border border-slate-200 text-red-600 hover:bg-red-50 hover:border-red-200 px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                    <ThumbsDown className="w-4 h-4" />
                    <span className="hidden sm:inline">Pass</span>
                  </button>
                  <button className="flex-1 lg:flex-none flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                    Déposer
                  </button>
                  <button className="flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-600 p-2 rounded-lg transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
