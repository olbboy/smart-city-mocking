
import React from 'react';

export const Zones: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">layers</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">Geofence Manager <span className="text-text-secondary font-normal ml-2">Sector Bounds</span></h2>
        </div>
        <div className="flex gap-2">
           <button className="h-9 px-4 rounded-lg bg-surface-dark-highlight text-white text-[10px] font-black uppercase tracking-widest border border-white/10">Import GeoJSON</button>
           <button className="h-9 px-4 rounded-lg bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg">+ New Zone</button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
         <div className="flex-1 relative bg-black">
            <iframe 
               width="100%" 
               height="100%" 
               className="absolute inset-0 grayscale-[0.8] opacity-30"
               style={{ border: 0 }} 
               src="https://maps.google.com/maps?q=Hanoi&t=m&z=14&ie=UTF8&iwloc=&output=embed"
            ></iframe>
            
            {/* Simulation of defined zones */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
               <polygon points="300,200 600,250 550,500 250,450" fill="rgba(19,127,236,0.15)" stroke="#137fec" strokeWidth="2" strokeDasharray="5,5" />
               <text x="350" y="240" fill="#137fec" className="text-[10px] font-black uppercase tracking-widest">Zone A - Central Plaza</text>
               
               <polygon points="700,400 900,450 850,600 650,550" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="2" />
               <text x="710" y="430" fill="#ef4444" className="text-[10px] font-black uppercase tracking-widest">Restricted Zone 4</text>
            </svg>

            {/* Editing Tools HUD */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-surface-dark/90 backdrop-blur-xl border border-white/10 p-1 rounded-2xl shadow-2xl">
               <button className="size-10 rounded-xl flex items-center justify-center text-primary bg-primary/10 hover:bg-primary hover:text-white transition-all"><span className="material-symbols-outlined">edit</span></button>
               <button className="size-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"><span className="material-symbols-outlined">polyline</span></button>
               <button className="size-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"><span className="material-symbols-outlined">square_foot</span></button>
               <div className="w-px h-6 bg-white/10 mx-2"></div>
               <button className="size-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-danger hover:bg-danger/10 transition-all"><span className="material-symbols-outlined">delete</span></button>
            </div>
         </div>

         <aside className="w-80 border-l border-surface-dark-highlight bg-surface-dark flex flex-col">
            <div className="p-4 border-b border-white/5 bg-background-dark/30">
               <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Defined Sectors</h3>
               <p className="text-xs text-white font-bold">Total: 4 Active Geofences</p>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-2">
               {[
                  { name: 'Central Plaza', type: 'Exclusion', rules: 4, color: 'primary' },
                  { name: 'Restricted Hub', type: 'Access Controlled', rules: 12, color: 'danger' },
                  { name: 'Transit Lane', type: 'Velocity Limit', rules: 2, color: 'warning' },
                  { name: 'Residential B', type: 'Noise Constraint', rules: 5, color: 'success' }
               ].map((zone, i) => (
                  <div key={i} className="p-4 rounded-xl bg-background-dark/50 border border-white/5 hover:border-white/20 transition-all group cursor-pointer">
                     <div className="flex justify-between items-start mb-2">
                        <span className={`material-symbols-outlined text-sm text-${zone.color}`}>verified</span>
                        <span className="text-[9px] font-mono text-slate-500">GID-49{i}</span>
                     </div>
                     <h4 className="text-[11px] font-bold text-white mb-1 uppercase">{zone.name}</h4>
                     <p className="text-[10px] text-slate-500 mb-3">{zone.type}</p>
                     <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 border-t border-white/5 pt-2 group-hover:text-primary">
                        <span>{zone.rules} RULES APPLIED</span>
                        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                     </div>
                  </div>
               ))}
            </div>
         </aside>
      </div>
    </div>
  );
};
