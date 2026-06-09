import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight, HardHat, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

const revenueData = [
  { name: 'Jan', value: 4200000 },
  { name: 'Feb', value: 3800000 },
  { name: 'Mar', value: 5100000 },
  { name: 'Apr', value: 4900000 },
  { name: 'May', value: 6200000 },
  { name: 'Jun', value: 5800000 },
  { name: 'Jul', value: 7100000 },
];

const stats = [
  { name: "Chiffre d'affaires YTD", value: '37 100 000 MAD', change: '+12,5%', icon: TrendingUp, positive: true },
  { name: 'Valeur des chantiers en cours', value: '142 500 000 MAD', change: '+5,2%', icon: HardHat, positive: true },
  { name: 'Appels d\'offres en attente', value: '89 000 000 MAD', change: '-2,4%', icon: AlertCircle, positive: false },
  { name: 'Taux de réussite', value: '34%', change: '+4,1%', icon: CheckCircle2, positive: true },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord</h1>
          <p className="text-sm text-slate-500">Bienvenue, voici ce qui se passe aujourd'hui.</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          Télécharger le rapport
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.name}</p>
                <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg">
                <stat.icon className="w-5 h-5 text-slate-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1.5">
              {stat.positive ? (
                <ArrowUpRight className="w-4 h-4 text-emerald-500" />
              ) : (
                <ArrowDownRight className="w-4 h-4 text-red-500" />
              )}
              <span className={`text-sm font-medium ${stat.positive ? 'text-emerald-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
              <span className="text-sm text-slate-500">vs mois dernier</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Aperçu du chiffre d'affaires</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                <Tooltip 
                  formatter={(value: any) => [`${Number(value).toLocaleString('fr-MA')} MAD`, "Chiffre d'affaires"]}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Actions urgentes</h2>
          <div className="flex-1 space-y-4">
            <div className="flex gap-4 items-start p-3 bg-red-50 rounded-lg border border-red-100">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-900">Date limite d'appel d'offres</p>
                <p className="text-sm text-red-700 mt-1">Construction d'un établissement scolaire à Hay Hassani, Casablanca. Échéance dans 2 jours.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-3 bg-amber-50 rounded-lg border border-amber-100">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-900">Alerte stock matériaux</p>
                <p className="text-sm text-amber-700 mt-1">Les stocks de ciment sur le chantier de Tanger sont inférieurs à 20 %. Réapprovisionnement requis.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-3 bg-blue-50 rounded-lg border border-blue-100">
              <HardHat className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-900">Inspection planifiée</p>
                <p className="text-sm text-blue-700 mt-1">Inspection du bureau d'études pour le pont d'Oujda demain à 10h00.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
