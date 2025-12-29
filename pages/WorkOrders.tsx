
import React from 'react';

const COLUMNS = [
  { id: 'new', label: 'New Tickets', color: 'bg-blue-500' },
  { id: 'active', label: 'In Progress', color: 'bg-orange-500' },
  { id: 'review', label: 'QA Review', color: 'bg-purple-500' },
  { id: 'done', label: 'Completed', color: 'bg-emerald-500' }
];

export const WorkOrders: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">assignment</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">Service Dispatch <span className="text-text-secondary font-normal ml-2">Field Ops</span></h2>
        </div>
        <button className="h-9 px-4 rounded-lg bg-primary text-white text-xs font-black shadow-lg shadow-blue-900/20 uppercase tracking-widest">+ Create Ticket</button>
      </header>

      <div className="flex-1 p-6 flex gap-6 overflow-x-auto no-scrollbar">
        {COLUMNS.map(col => (
          <div key={col.id} className="min-w-[320px] flex flex-col gap-4">
             <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <div className={`size-2 rounded-full ${col.color}`}></div>
                  <h3 className="text-sm font-black text-white uppercase tracking-widest">{col.label}</h3>
                </div>
                <span className="text-[10px] font-bold text-slate-500 bg-white/5 px-2 py-0.5 rounded">3</span>
             </div>

             <div className="flex-1 space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-surface-dark p-4 rounded-xl border border-surface-dark-highlight hover:border-white/20 transition-all cursor-grab active:cursor-grabbing group shadow-lg shadow-black/20">
                    <div className="flex justify-between items-start mb-3">
                       <span className="text-[10px] font-black text-primary uppercase tracking-tighter">Maintenance #02{i}</span>
                       <span className="material-symbols-outlined text-slate-500 text-sm group-hover:text-white transition-colors">more_horiz</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-200 mb-2 leading-relaxed">Repair damaged Optical Node at Section 4, West End.</h4>
                    <div className="flex items-center gap-2 mb-4">
                       <img src={`https://i.pravatar.cc/150?u=${i}`} className="size-5 rounded-full border border-white/10" alt="Tech" />
                       <span className="text-[10px] text-slate-500 font-medium">Assignee: Tech_{i + 10}</span>
                    </div>
                    <div className="flex justify-between items-center pt-3 border-t border-white/5">
                       <span className="text-[9px] text-slate-600 font-bold uppercase">SLA: 4h left</span>
                       <span className="text-[9px] bg-red-500/10 text-red-500 px-1.5 py-0.5 rounded font-black">HIGH</span>
                    </div>
                  </div>
                ))}
                <button className="w-full py-3 rounded-xl border-2 border-dashed border-white/5 text-[10px] font-black text-slate-600 hover:border-primary/20 hover:text-primary transition-all uppercase tracking-widest">
                  Drop here
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
