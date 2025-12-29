
import React from 'react';

export const Integrations: React.FC = () => {
  const APPS = [
    { name: 'Google Maps GIS', desc: 'Real-time street data and traffic flow overlays.', icon: 'public', status: 'Connected' },
    { name: 'Weather.com', desc: 'Precipitation and storm tracking for emergency dispatch.', icon: 'cloud', status: 'Active' },
    { name: 'Azure Active Directory', desc: 'Single Sign-On for municipal employees.', icon: 'lock', status: 'Connected' },
    { name: 'Twilio Gateway', desc: 'SMS and Voice broadcast infrastructure.', icon: 'phonelink_ring', status: 'Active' },
    { name: 'ElasticSearch', desc: 'High-speed log indexing and event searching.', icon: 'search', status: 'Healthy' },
    { name: 'MQTT Broker', desc: 'IoT sensor communication and heartbeat monitoring.', icon: 'hub', status: 'Connected' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">hub</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">System Integrations <span className="text-text-secondary font-normal ml-2">External Modules</span></h2>
        </div>
        <div className="flex items-center gap-3">
           <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg">6 Active Plugins</span>
           <button className="h-10 px-6 rounded-lg bg-primary text-white text-xs font-black shadow-lg">Browse Marketplace</button>
        </div>
      </header>

      <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 overflow-y-auto no-scrollbar">
        {APPS.map((app, i) => (
          <div key={i} className="bg-surface-dark p-6 rounded-3xl border border-white/5 hover:border-primary/50 transition-all flex flex-col group shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${app.status === 'Active' || app.status === 'Connected' || app.status === 'Healthy' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>
                {app.status}
              </span>
            </div>
            
            <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform shadow-inner">
              <span className="material-symbols-outlined text-3xl">{app.icon}</span>
            </div>

            <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2">{app.name}</h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-8 flex-1">{app.desc}</p>
            
            <div className="flex gap-2">
              <button className="flex-1 py-2 rounded-xl text-[10px] font-black uppercase text-white bg-primary hover:bg-primary-hover transition-colors shadow-lg shadow-blue-900/10">Manage</button>
              <button className="size-9 rounded-xl flex items-center justify-center text-slate-500 border border-white/5 hover:bg-white/5 transition-colors">
                <span className="material-symbols-outlined text-[18px]">more_vert</span>
              </button>
            </div>
          </div>
        ))}

        <button className="h-full min-h-[220px] rounded-3xl border-2 border-dashed border-white/5 flex flex-col items-center justify-center gap-3 text-slate-600 hover:border-primary/20 hover:text-primary transition-all group">
          <span className="material-symbols-outlined text-4xl group-hover:scale-110 transition-transform">add_box</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Install New Plugin</span>
        </button>
      </div>
    </div>
  );
};
