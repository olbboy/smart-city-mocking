
import React from 'react';

export const Settings: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">settings</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">System Configuration <span className="text-text-secondary font-normal ml-2">Node Admin</span></h2>
        </div>
        <button className="h-10 px-6 rounded-lg bg-primary text-white text-xs font-black shadow-lg">Save Global State</button>
      </header>

      <div className="flex-1 p-8 grid grid-cols-1 xl:grid-cols-2 gap-12 overflow-y-auto no-scrollbar max-w-6xl">
         {/* Interface Settings */}
         <section className="space-y-6">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] border-b border-white/5 pb-2">Appearance & UX</h3>
            <div className="space-y-4">
               <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-dark border border-white/5">
                  <div>
                     <p className="text-sm font-bold text-white">HUD High-Density Mode</p>
                     <p className="text-xs text-slate-500">Maximum data visibility for operations center.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-background-dark rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
               </div>
               <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-dark border border-white/5">
                  <div>
                     <p className="text-sm font-bold text-white">Hardware Acceleration</p>
                     <p className="text-xs text-slate-500">Use GPU for real-time map & GIS rendering.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-background-dark rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
               </div>
            </div>
         </section>

         {/* Security & Access */}
         <section className="space-y-6">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] border-b border-white/5 pb-2">Global Security</h3>
            <div className="space-y-4">
               <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-dark border border-white/5">
                  <div>
                     <p className="text-sm font-bold text-white">Two-Factor Authentication</p>
                     <p className="text-xs text-slate-500">Require mobile verification for admin changes.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-background-dark rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
               </div>
               <div className="p-6 rounded-2xl bg-surface-dark border border-white/5">
                  <p className="text-sm font-bold text-white mb-2">Primary Node API Key</p>
                  <div className="flex gap-2">
                     <input type="password" value="****************************************" readOnly className="flex-1 bg-background-dark border border-white/5 rounded-lg px-3 text-xs text-slate-500 font-mono outline-none" />
                     <button className="p-2 bg-white/5 rounded-lg hover:text-primary transition-colors"><span className="material-symbols-outlined text-lg">content_copy</span></button>
                  </div>
               </div>
            </div>
         </section>
      </div>
    </div>
  );
};
