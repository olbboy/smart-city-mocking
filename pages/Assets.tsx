
import React from 'react';

export const Assets: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">inventory_2</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">System Assets <span className="text-text-secondary font-normal ml-2">Node Inventory</span></h2>
        </div>
        <div className="flex gap-3">
           <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[20px]">search</span>
              <input type="text" placeholder="Search S/N..." className="bg-background-dark border border-surface-dark-highlight rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-primary outline-none" />
           </div>
           <button className="h-10 px-6 rounded-lg bg-primary text-white text-xs font-black shadow-lg">Scan New Asset</button>
        </div>
      </header>

      <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Optical Nodes', value: 124, status: 'Online' },
              { label: 'IoT Sensors', value: 890, status: '98% active' },
              { label: 'Edge Servers', value: 12, status: 'Healthy' },
              { label: 'Mobile Units', value: 5, status: 'Patrol Active' }
            ].map((stat, i) => (
              <div key={i} className="bg-surface-dark p-5 rounded-2xl border border-white/5 shadow-xl">
                 <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">{stat.label}</p>
                 <div className="flex items-baseline justify-between">
                    <h3 className="text-3xl font-black text-white">{stat.value}</h3>
                    <span className="text-[10px] text-emerald-500 font-bold uppercase">{stat.status}</span>
                 </div>
              </div>
            ))}
         </div>

         <div className="bg-surface-dark rounded-3xl border border-surface-dark-highlight overflow-hidden shadow-2xl">
            <table className="w-full text-left">
               <thead className="bg-background-dark/50 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] border-b border-white/5">
                  <tr>
                     <th className="px-6 py-5">Device Name</th>
                     <th className="px-6 py-5">Serial No.</th>
                     <th className="px-6 py-5">Type</th>
                     <th className="px-6 py-5">Battery</th>
                     <th className="px-6 py-5">Signal</th>
                     <th className="px-6 py-5 text-right">Health</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-white/5">
                  {[...Array(8)].map((_, i) => (
                    <tr key={i} className="hover:bg-white/[0.01] transition-colors group cursor-pointer">
                       <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                             <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                                <span className="material-symbols-outlined text-[20px]">memory</span>
                             </div>
                             <span className="text-sm font-bold text-slate-200">Edge-Node-Hanoi-{100 + i}</span>
                          </div>
                       </td>
                       <td className="px-6 py-4 text-xs font-mono text-slate-500">CV-OPT-{40292 + i}</td>
                       <td className="px-6 py-4">
                          <span className="text-[10px] font-bold text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5 uppercase">Optical</span>
                       </td>
                       <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                             <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500" style={{ width: '85%' }}></div>
                             </div>
                             <span className="text-[10px] font-mono text-slate-400">85%</span>
                          </div>
                       </td>
                       <td className="px-6 py-4 text-xs font-mono text-emerald-500">-62dBm</td>
                       <td className="px-6 py-4 text-right">
                          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Nominal</span>
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};
