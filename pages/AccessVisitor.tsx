
import React from 'react';

export const AccessVisitor: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">badge</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">Credential Monitor <span className="text-text-secondary font-normal ml-2">Access Logs</span></h2>
        </div>
        <div className="flex items-center gap-2 bg-background-dark/50 p-1 rounded-lg border border-white/5">
           <button className="px-4 py-1.5 rounded-md text-[10px] font-bold text-white bg-primary">Live Feed</button>
           <button className="px-4 py-1.5 rounded-md text-[10px] font-bold text-slate-500 hover:text-white">Historical</button>
        </div>
      </header>

      <div className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 overflow-y-auto no-scrollbar">
        {/* Main Log Table */}
        <div className="lg:col-span-2 space-y-4">
           <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest px-2">Recent Access Events</h3>
           <div className="bg-surface-dark rounded-2xl border border-surface-dark-highlight overflow-hidden shadow-2xl">
              <table className="w-full text-left">
                 <thead className="bg-background-dark/50 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] border-b border-white/5">
                    <tr>
                       <th className="px-6 py-4">Identity</th>
                       <th className="px-6 py-4">Method</th>
                       <th className="px-6 py-4">Location</th>
                       <th className="px-6 py-4">Time</th>
                       <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                    {[
                      { name: 'John Doe', method: 'Face ID', loc: 'North Gate', time: '14:02:15', status: 'Allowed' },
                      { name: 'Unknown Target', method: 'Motion', loc: 'Secure Area B', time: '13:58:04', status: 'Denied' },
                      { name: 'Alice Smith', method: 'RFID Card', loc: 'Level 2 Lobby', time: '13:50:22', status: 'Allowed' },
                      { name: 'Contractor #09', method: 'QR Key', loc: 'Loading Dock', time: '13:42:11', status: 'Allowed' }
                    ].map((event, i) => (
                      <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                         <td className="px-6 py-4 flex items-center gap-3">
                            <div className="size-8 rounded-lg bg-slate-800 overflow-hidden border border-white/10">
                               <img src={`https://i.pravatar.cc/100?u=${i}`} className="w-full h-full object-cover" alt="" />
                            </div>
                            <span className="text-sm font-bold text-slate-200">{event.name}</span>
                         </td>
                         <td className="px-6 py-4 text-xs font-mono text-slate-400">{event.method}</td>
                         <td className="px-6 py-4 text-xs text-slate-300">{event.loc}</td>
                         <td className="px-6 py-4 text-xs font-mono text-slate-500">{event.time}</td>
                         <td className="px-6 py-4 text-right">
                            <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${event.status === 'Allowed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                               {event.status}
                            </span>
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        {/* Sidebar Intelligence */}
        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col gap-4">
              <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                 <span className="material-symbols-outlined text-primary text-sm">security</span> Identity Summary
              </h3>
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-background-dark p-4 rounded-xl border border-white/5">
                    <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Total entries</p>
                    <p className="text-2xl font-black text-white">428</p>
                 </div>
                 <div className="bg-background-dark p-4 rounded-xl border border-white/5">
                    <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Anomalies</p>
                    <p className="text-2xl font-black text-red-500">2</p>
                 </div>
              </div>
              <div className="pt-4 mt-2 border-t border-white/5">
                 <p className="text-[10px] text-slate-400 font-bold mb-3 uppercase tracking-tighter">Peak Access Hours</p>
                 <div className="h-12 flex items-end gap-1">
                    {[40, 60, 30, 80, 50, 90, 40].map((h, i) => (
                      <div key={i} className="flex-1 bg-primary/20 rounded-t-sm relative group">
                         <div className="absolute bottom-0 left-0 right-0 bg-primary group-hover:bg-white transition-all" style={{ height: `${h}%` }}></div>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
