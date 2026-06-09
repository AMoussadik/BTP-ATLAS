import { useState } from 'react';
import { 
  Search, Plus, Filter, Mail, Phone, MoreHorizontal, 
  FileText, CheckCircle, Clock, XCircle, Send, LayoutGrid, List
} from 'lucide-react';
import { cn } from '../lib/utils';
import type { Contact, Quote } from '../types';

const mockContacts: Contact[] = [
  { id: '1', name: 'Yassine Alami', company: 'Alami Promotion', type: 'client', email: 'y.alami@alami.ma', phone: '0661122334', status: 'active', lastContact: '2024-05-15', totalValue: 4500000 },
  { id: '2', name: 'Khadija Bennani', company: 'ArchiDesign SARL', type: 'architect', email: 'k.bennani@archidesign.ma', phone: '0661445566', status: 'active', lastContact: '2024-05-18', totalValue: 120000 },
  { id: '3', name: 'Driss Mansouri', company: 'Mansouri Construction', type: 'subcontractor', email: 'd.mansouri@mc.ma', phone: '0522334455', status: 'lead', lastContact: '2024-05-10', totalValue: 0 },
];

const mockQuotes: Quote[] = [
  { id: 'Q-2024-001', title: 'Gros Œuvre Villa Anfa', contactId: '1', amount: 1250000, status: 'accepted', date: '2024-04-10' },
  { id: 'Q-2024-002', title: 'Menuiserie Aluminium Tanger', contactId: '2', amount: 340000, status: 'sent', date: '2024-05-12' },
];

export function CRM() {
  const [view, setView] = useState<'list' | 'grid'>('list');
  const [activeTab, setActiveTab] = useState<'contacts' | 'quotes'>('contacts');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': case 'accepted': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'lead': case 'sent': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">CRM Construction Haute Performance</h1>
          <p className="text-sm text-slate-500">Gérez vos clients, partenaires et devis avec une efficacité maximale.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            Nouveau {activeTab === 'contacts' ? 'Contact' : 'Devis'}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
        <button 
          onClick={() => setActiveTab('contacts')}
          className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all", activeTab === 'contacts' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600 hover:text-slate-900")}
        >
          Contacts
        </button>
        <button 
          onClick={() => setActiveTab('quotes')}
          className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all", activeTab === 'quotes' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600 hover:text-slate-900")}
        >
          Devis
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex flex-1 min-w-[240px] items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus-within:ring-2 focus-within:ring-indigo-500">
            <Search className="w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Rechercher..." className="bg-transparent border-none outline-none text-sm w-full" />
          </div>
          <div className="flex items-center gap-2">
            <div className="flex border border-slate-200 rounded-lg overflow-hidden">
              <button onClick={() => setView('list')} className={cn("p-2 transition-colors", view === 'list' ? "bg-slate-100 text-indigo-600" : "bg-white text-slate-400 hover:text-slate-600")}>
                <List className="w-4 h-4" />
              </button>
              <button onClick={() => setView('grid')} className={cn("p-2 transition-colors", view === 'grid' ? "bg-slate-100 text-indigo-600" : "bg-white text-slate-400 hover:text-slate-600")}>
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
            <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
          </div>
        </div>

        {activeTab === 'contacts' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Valeur Totale</th>
                  <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mockContacts.map((contact) => (
                  <tr key={contact.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
                          {contact.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{contact.name}</p>
                          <p className="text-xs text-slate-500">{contact.company}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-1 rounded capitalize">
                        {contact.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn("text-[10px] font-bold uppercase px-2 py-1 rounded-full border", getStatusColor(contact.status))}>
                        {contact.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-700">{contact.totalValue.toLocaleString()} MAD</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50"><Mail className="w-4 h-4" /></button>
                        <button className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50"><Phone className="w-4 h-4" /></button>
                        <button className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50"><MoreHorizontal className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
            {mockQuotes.map((quote) => (
              <div key={quote.id} className="border border-slate-200 rounded-xl p-4 hover:border-indigo-300 transition-all group">
                <div className="flex justify-between items-start mb-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className={cn("text-[10px] font-bold uppercase px-2 py-1 rounded-full border", getStatusColor(quote.status))}>
                    {quote.status}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">{quote.title}</h3>
                <p className="text-xs text-slate-500 mb-4">Ref: {quote.id}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-medium">Montant</p>
                    <p className="text-sm font-bold text-indigo-600">{quote.amount.toLocaleString()} MAD</p>
                  </div>
                  <button className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                    Envoyer
                    <Send className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold">Conversion Leads</h3>
          </div>
          <p className="text-3xl font-bold mb-1">68%</p>
          <p className="text-indigo-100 text-xs">+12% par rapport au mois dernier</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">En Attente</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 mb-1">14</p>
          <p className="text-slate-500 text-xs">Devis à relancer cette semaine</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg">
              <XCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">Perdus</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900 mb-1">3</p>
          <p className="text-slate-500 text-xs">Analyse de motifs requise</p>
        </div>
      </div>
    </div>
  );
}
