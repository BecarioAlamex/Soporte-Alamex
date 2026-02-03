import React from 'react';

const NavBtn = ({ icon, label, active, onClick }) => (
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

export default NavBtn;