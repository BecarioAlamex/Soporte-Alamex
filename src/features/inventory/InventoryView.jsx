import React, { useState } from 'react';
import { Search, Plus, Monitor, Calendar, Printer, Camera, Wifi, Smartphone, MousePointer2, Droplet } from 'lucide-react';

/** * NOTA PARA DESARROLLO LOCAL:
 * En un entorno real, CATEGORIES y StatusBadge se importarían de sus respectivos archivos.
 * Se incluyen aquí para asegurar que la vista previa en Canvas funcione correctamente.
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

const StatusBadge = ({ status }) => {
  const styles = {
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

const InventoryView = ({ inventory, onAdd }) => {
  const [search, setSearch] = useState('');

  const filtered = inventory.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase()) || 
    item.serial.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nombre o serie..." 
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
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
        {filtered.map(item => {
          const category = CATEGORIES.find(c => c.id === item.category);
          const Icon = category?.icon || Monitor;
          return (
            <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl bg-slate-50 ${category?.color} group-hover:scale-110 transition-transform`}>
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

export default InventoryView;