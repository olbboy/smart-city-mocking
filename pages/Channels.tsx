
import React from 'react';

export const Channels: React.FC = () => {
  const CHANNELS = [
    { id: 1, name: 'Main SOC Dispatch', type: 'Radio', status: 'Online', targets: 'Unit 401, 402, 405', lastActivity: '2m ago', active: true },
    { id: 2, name: 'Critical SMS Alerts', type: 'SMS Gateway', status: 'Healthy', targets: 'All Supervisors', lastActivity: '14m ago', active: true },
    { id: 3, name: 'DevOps Slack Hook', type: 'Webhook', status: 'Connected', targets: '#city-ops-alerts', lastActivity: '1h ago', active: true },
    { id: 4, name: 'Citizen App Push', type: 'FCM/Push', status: 'Standby', targets: 'Mobile Subscribers', lastActivity: '4h ago', active: false },
    { id: 5, name: 'Email Audit Log', type: 'SMTP', status: 'Delayed', targets: 'audit@cvision.gov', lastActivity: '1d ago', active: true },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">campaign</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">Alert Channels <span className="text-text-secondary font-normal ml-2">Broadcast Config</span></h2>
        </div>
        <button className="h-10 px-6 rounded-lg bg-primary text-white text-xs font-black shadow-lg uppercase tracking-widest">+ Connect Channel</button>
      </header>

      <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
        <div className="grid grid-cols-1 gap-4 max-w-5xl mx-auto">
          {CHANNELS.map((channel) => (
            <div key={channel.id} className="bg-surface-dark rounded-2xl border border-white/5 p-6 flex items-center gap-6 group hover:border-primary/30 transition-all">
              <div className={`size-14 rounded-2xl flex items-center justify-center shadow-lg ${channel.active ? 'bg-primary/10 text-primary border border-primary/20' : 'bg-slate-800 text-slate-500 border border-white/5'}`}>
                <span className="material-symbols-outlined text-3xl">
                  {channel.type === 'Radio' ? 'settings_input_antenna' : channel.type === 'SMS Gateway' ? 'sms' : channel.type === 'Webhook' ? 'api' : 'mail'}
                </span>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-white font-bold text-base truncate">{channel.name}</h3>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${channel.status === 'Online' || channel.status === 'Healthy' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'}`}>
                    {channel.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">groups</span> {channel.targets}</span>
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">history</span> {channel.lastActivity}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] font-bold text-slate-600 uppercase">Auto-trigger</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={channel.active} className="sr-only peer" />
                    <div className="w-9 h-5 bg-background-dark peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                <button className="p-2 text-slate-500 hover:text-white transition-colors">
                  <span className="material-symbols-outlined">settings</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
