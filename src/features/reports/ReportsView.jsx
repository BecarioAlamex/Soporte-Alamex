import React from 'react';
import { Droplet } from 'lucide-react';

const ReportsView = () => {
  const chartData = [65, 40, 85, 30, 95, 55, 75];
  
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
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
                  className="bg-blue-500 rounded-t-xl transition-all duration-700 hover:bg-blue-600 cursor-pointer"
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

export default ReportsView;