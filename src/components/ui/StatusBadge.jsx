import React from 'react';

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

export default StatusBadge;