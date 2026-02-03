import React from 'react';
import { Monitor, AlertTriangle, CheckCircle2, Clock, Calendar } from 'lucide-react';

const DashboardView = ({ inventory, tasks }) => {
  const stats = [
    { label: 'Total Activos', value: inventory.length, icon: Monitor, color: 'bg-blue-500' },
    { label: 'Alertas Hoy', value: tasks.filter(t => t.priority === 'Alta').length, icon: AlertTriangle, color: 'bg-amber-500' },
    { label: 'Tareas Listas', value: 24, icon: CheckCircle2, color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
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
          {tasks.map(task => (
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

export default DashboardView;