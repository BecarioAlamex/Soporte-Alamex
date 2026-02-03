import React, { useState, useMemo } from 'react';
import { 
  Layout, Plus, Settings, Monitor, Printer, Camera, Wifi, 
  Smartphone, MousePointer2, Droplet, Calendar, AlertTriangle, 
  BarChart3, Trash2, CheckCircle2, Clock, Search, ShieldCheck 
} from 'lucide-react';

/** * SISTEMA DE INVENTARIO ALAMEX
 */

const CATEGORIES = [
  { id: 'equipos', label: 'Equipos/PC', icon: Monitor, color: 'text-blue-500' },
  { id: 'impresoras', label: 'Impresoras', icon: Printer, color: 'text-green-500' },
  { id: 'camaras', label: 'Cámaras', icon: Camera, color: 'text-purple-500' },
  { id: 'internet', label: 'Internet/Red', icon: Wifi, color: 'text-orange-500' },
  { id: 'celulares', label: 'Celulares', icon: Smartphone, color: 'text-pink-500' },
  { id: 'perifericos', label: 'Periféricos', icon: MousePointer2, color: 'text-indigo-500' },
  { id: 'consumibles', label: 'Consumibles', icon: Droplet, color: 'text-cyan-500' },
];

const StatusBadge = ({ status }: any) => {
  const styles: any = {
    'Operativo': 'bg-green-100 text-green-700',
    'Mantenimiento': 'bg-amber-100 text-amber-700',
    'Baja': 'bg-red-100 text-red-700',
    'Revisión': 'bg-blue-100 text-blue-700'
  };
  return (
    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${styles[status] || 'bg-slate-100'}`}>
      {status}
    </span>
  );
};

const NavBtn = ({ icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 font-bold' 
        : 'hover:bg-white/5 hover:text-slate-200 text-slate-400'
    }`}
  >
    {icon} {label}
  </button>
);

const DashboardView = ({ inventory, tasks }: any) => {
  const stats = [
    { label: 'Total Activos', value: inventory.length, icon: Monitor, color: 'bg-blue-500' },
    { label: 'Alertas Hoy', value: tasks.filter((t: any) => t.priority === 'Alta').length, icon: AlertTriangle, color: 'bg-amber-500' },
    { label: 'Tareas Listas', value: 24, icon: CheckCircle2, color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`${s.color} p-3 rounded-xl text-white`}>
              <s.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{s.label}</p>
              <p className="text-2xl font-bold text-slate-800">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Clock size={20} className="text-blue-500" /> Agenda de Mantenimientos
        </h3>
        <div className="divide-y divide-slate-50">
          {tasks.map((task: any) => (
            <div key={task.id} className="py-4 flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${task.priority === 'Alta' ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-400'}`}>
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="font-semibold text-slate-700">{task.title}</p>
                  <p className="text-xs text-slate-400">{task.date} • {task.assetName}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-lg text-xs font-bold ${task.priority === 'Alta' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                {task.priority}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const InventoryView = ({ inventory, onAdd }: any) => {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => 
    inventory.filter((item: any) => 
      item.name.toLowerCase().includes(search.toLowerCase()) || 
      item.serial.toLowerCase().includes(search.toLowerCase())
    ), [inventory, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nombre o serie..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button 
          onClick={onAdd}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl hover:bg-slate-800 transition-all shadow-lg active:scale-95"
        >
          <Plus size={20} /> Registrar Equipo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item: any) => {
          const category = CATEGORIES.find(c => c.id === item.category);
          const Icon = category?.icon || Monitor;
          return (
            <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl bg-slate-50 ${category?.color}`}>
                  <Icon size={24} />
                </div>
                <StatusBadge status={item.status} />
              </div>
              <h4 className="font-bold text-slate-800 text-lg">{item.name}</h4>
              <p className="text-sm text-slate-400 font-mono mb-4">{item.serial}</p>
              <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1"><Calendar size={14} /> {item.lastMaint}</span>
                <button className="text-blue-600 hover:text-blue-800">Ver historial</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ReportsView = () => {
  const chartData = [65, 40, 85, 30, 95, 55, 75];
  
  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Análisis de Consumo de Tinta</h3>
            <p className="text-sm text-slate-500">Estimación de recambio para Impresora L3250</p>
          </div>
          <div className="bg-green-50 text-green-700 px-4 py-2 rounded-xl text-sm font-bold">
            Próxima carga: ~15 de Marzo
          </div>
        </div>

        <div className="h-64 flex items-end justify-between gap-3 px-2">
          {chartData.map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-3">
              <div className="w-full relative group">
                <div 
                  className="bg-blue-500 rounded-t-xl transition-all duration-300 hover:bg-blue-600 cursor-pointer"
                  style={{ height: `${val}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                    {val}%
                  </div>
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Sem {i+1}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
             <Droplet size={18} className="text-cyan-500" /> Stock de Consumibles
          </h4>
          <div className="space-y-4">
            {[
              { label: 'Tinta BK 544', stock: 12, status: 'OK' },
              { label: 'Micas iPhone 14', stock: 3, status: 'Bajo' },
              { label: 'Pilas AAA', stock: 45, status: 'OK' },
              { label: 'Fundas Silicona', stock: 5, status: 'Revisar' }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-400">{item.stock} pza</span>
                  <span className={`w-2 h-2 rounded-full ${item.status === 'OK' ? 'bg-green-500' : 'bg-amber-500'}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [showModal, setShowModal] = useState(false);
  
  const [inventory] = useState([
    { id: 1, name: 'Workstation Diseño 01', category: 'equipos', serial: 'ALX-PC-001', status: 'Operativo', lastMaint: '2024-01-15' },
    { id: 2, name: 'Epson L3250 Oficina', category: 'impresoras', serial: 'EPS-998822', status: 'Mantenimiento', lastMaint: '2024-02-01' },
    { id: 3, name: 'Cámara Acceso Principal', category: 'camaras', serial: 'HIK-4433', status: 'Operativo', lastMaint: '2023-11-20' },
  ]);

  const tasks = [
    { id: 1, title: 'Limpieza de Cabezales', assetName: 'Epson L3250', date: 'Hoy', priority: 'Alta' },
    { id: 2, title: 'Actualización de Firmware', assetName: 'Cámara Acceso', date: 'Mañana', priority: 'Media' },
    { id: 3, title: 'Respaldo de Servidor', assetName: 'Servidor Local', date: '12 Feb', priority: 'Baja' },
  ];

  const renderContent = () => {
    switch(currentTab) {
      case 'dashboard': return <DashboardView inventory={inventory} tasks={tasks} />;
      case 'inventory': return <InventoryView inventory={inventory} onAdd={() => setShowModal(true)} />;
      case 'reports': return <ReportsView />;
      default: return <DashboardView inventory={inventory} tasks={tasks} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 flex flex-col p-6 text-slate-400 shrink-0">
        <div className="flex items-center gap-3 text-white mb-12">
          <div className="bg-blue-600 p-2.5 rounded-xl">
            <ShieldCheck size={24} />
          </div>
          <h1 className="text-xl font-black tracking-tight italic">ALAMEX</h1>
        </div>

        <nav className="space-y-1">
          <p className="text-[10px] uppercase font-bold text-slate-600 mb-4 px-2">Menú Principal</p>
          <NavBtn icon={<Layout size={20}/>} label="Panel Control" active={currentTab === 'dashboard'} onClick={() => setCurrentTab('dashboard')} />
          <NavBtn icon={<Monitor size={20}/>} label="Inventario" active={currentTab === 'inventory'} onClick={() => setCurrentTab('inventory')} />
          <NavBtn icon={<BarChart3 size={20}/>} label="Reportes & Tintas" active={currentTab === 'reports'} onClick={() => setCurrentTab('reports')} />
          
          <div className="pt-8">
            <p className="text-[10px] uppercase font-bold text-slate-600 mb-4 px-2">Soporte Técnico</p>
            <NavBtn icon={<Settings size={20}/>} label="Configuración" />
          </div>
        </nav>

        <div className="mt-auto bg-white/5 p-4 rounded-2xl border border-white/10">
          <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Usuario</p>
          <p className="text-sm font-bold text-slate-200">Soporte Alamex</p>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-slate-50/80 backdrop-blur-md px-8 py-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-800 capitalize">
            {currentTab === 'dashboard' ? 'Panel de Control' : currentTab === 'inventory' ? 'Inventario' : 'Reportes & Tintas'}
          </h2>
          <div className="flex items-center gap-4">
            <div className="relative p-2 bg-white rounded-xl shadow-sm border border-slate-100 cursor-pointer">
              <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              <AlertTriangle size={18} className="text-slate-400" />
            </div>
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-bold text-sm">SA</div>
          </div>
        </header>

        <div className="px-8 pb-12 max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* Modal Mockup */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden p-6">
            <div className="border-b border-slate-50 flex justify-between items-center pb-4 mb-4">
              <h3 className="font-bold text-xl">Nuevo Registro</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <Trash2 size={20}/>
              </button>
            </div>
            <div className="space-y-4">
              <input placeholder="Nombre del equipo" className="w-full p-3 bg-slate-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-blue-500" />
              <select className="w-full p-3 bg-slate-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-blue-500">
                {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
              <input placeholder="Número de Serie" className="w-full p-3 bg-slate-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-blue-500" />
              <div className="flex gap-4 pt-4">
                <button onClick={() => setShowModal(false)} className="flex-1 py-3 font-bold text-slate-500">Cerrar</button>
                <button className="flex-1 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-lg">Guardar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;