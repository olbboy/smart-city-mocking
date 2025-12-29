
import React from 'react';

export const Trajectory: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-background-dark">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-6 shrink-0 shadow-lg">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">timeline</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">Object Trajectory <span className="text-text-secondary font-normal ml-2">GIS Pathing</span></h2>
        </div>
        <div className="flex gap-2">
           <button className="h-9 px-4 rounded-lg bg-surface-dark-highlight text-white text-xs font-bold border border-white/5">Export CSV</button>
           <button className="h-9 px-4 rounded-lg bg-primary text-white text-xs font-bold shadow-lg">New Tracking Target</button>
        </div>
      </header>
      
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 relative bg-black">
          {/* Map Overlay Simulation */}
          <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuAk7GFDdtx6dEOz8xwHNyq6Fxtzx9mkSgeIN1usQC5vS88EL883oHX-Oppjra7dCFHVzF44Voo0ZlWg3ykqZ3jsGC2ZEsTILzlzZGfYvhcIFKTiwJpSoie6q67qd-SEPUGB9niAb6GN0LFeBe8AuVpSy4ONJEjtM2IlbeNa-Fel3a1cgGHM_9-aXcZC7dwB8091XtEGmheXcPKUQCkAFb-WxC4Z_nlyFuoHBYA90ZzRi4EPFZ7UtJKByz-P1zr9xdv9fWUvmlYHknk')] bg-cover opacity-20 grayscale"></div>
          
          {/* Neon Pathing Line */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <path d="M 200,300 L 400,350 L 500,200 L 700,400 L 900,380" stroke="#137fec" strokeWidth="3" fill="none" strokeDasharray="10,5" className="animate-[scan_10s_linear_infinite]" />
            <circle cx="900" cy="380" r="5" fill="#137fec" className="animate-pulse" />
          </svg>

          {/* HUD Stats */}
          <div className="absolute top-6 left-6 flex flex-col gap-4">
             <div className="glass-panel p-4 rounded-xl border border-white/10 w-64 backdrop-blur-xl">
                <p className="text-primary text-[10px] font-black uppercase tracking-widest mb-3">Target Details</p>
                <div className="space-y-2">
                   <div className="flex justify-between text-[11px]"><span className="text-slate-500">ID:</span> <span className="text-white font-mono">TGT_TRK_094</span></div>
                   <div className="flex justify-between text-[11px]"><span className="text-slate-500">TYPE:</span> <span className="text-white font-bold">VEHICLE</span></div>
                   <div className="flex justify-between text-[11px]"><span className="text-slate-500">SPEED:</span> <span className="text-emerald-400 font-bold">42 KM/H</span></div>
                   <div className="flex justify-between text-[11px]"><span className="text-slate-500">DIR:</span> <span className="text-white font-bold">NNW</span></div>
                </div>
             </div>
          </div>
        </div>

        <aside className="w-80 border-l border-surface-dark-highlight bg-surface-dark flex flex-col p-4 gap-4 overflow-y-auto no-scrollbar">
           <h3 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-2">Tracking History</h3>
           {[...Array(5)].map((_, i) => (
             <div key={i} className="bg-background-dark/50 p-3 rounded-lg border border-white/5 hover:border-primary/30 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-mono text-slate-500">LOG #{4020 - i}</span>
                  <span className="text-[9px] text-primary uppercase font-bold">Node Detect</span>
                </div>
                <p className="text-xs text-slate-200 font-bold mb-1">Pass Point: Section {i + 1}</p>
                <div className="flex justify-between items-center text-[10px] text-slate-500">
                   <span>14:0{i + 1}:22 PM</span>
                   <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                </div>
             </div>
           ))}
        </aside>
      </div>
    </div>
  );
};
