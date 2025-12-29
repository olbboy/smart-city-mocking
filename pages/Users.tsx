
import React from 'react';

export const Users: React.FC = () => {
  const USERS = [
    { name: 'Sarah Chen', role: 'System Architect', dept: 'IT Infrastructure', lastSeen: 'Active now', avatar: 'https://i.pravatar.cc/100?u=sarah' },
    { name: 'Markus Vanhala', role: 'SOC Supervisor', dept: 'Emergency Dispatch', lastSeen: '2h ago', avatar: 'https://i.pravatar.cc/100?u=markus' },
    { name: 'Elena Rodriguez', role: 'Traffic Engineer', dept: 'Municipal Transit', lastSeen: '12m ago', avatar: 'https://i.pravatar.cc/100?u=elena' },
    { name: 'David Kim', role: 'Data Analyst', dept: 'Smart City Insights', lastSeen: '3d ago', avatar: 'https://i.pravatar.cc/100?u=david' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">manage_accounts</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">Users & Roles <span className="text-text-secondary font-normal ml-2">Access Control</span></h2>
        </div>
        <button className="h-10 px-6 rounded-lg bg-primary text-white text-xs font-black shadow-lg uppercase tracking-widest">+ Invite Operator</button>
      </header>

      <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
        <div className="bg-surface-dark rounded-3xl border border-white/5 overflow-hidden shadow-2xl max-w-6xl mx-auto">
          <div className="p-6 border-b border-white/5 bg-background-dark/30 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button className="text-[10px] font-black text-white bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-lg uppercase">All Personnel</button>
              <button className="text-[10px] font-black text-slate-500 hover:text-white px-3 py-1.5 rounded-lg uppercase transition-colors">Pending Invites</button>
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[18px]">search</span>
              <input type="text" placeholder="Search users..." className="bg-background-dark border border-white/5 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white outline-none focus:border-primary w-64" />
            </div>
          </div>
          
          <table className="w-full text-left">
            <thead className="bg-background-dark/20 text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] border-b border-white/5">
              <tr>
                <th className="px-6 py-4">Identity</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Permissions</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {USERS.map((user, i) => (
                <tr key={i} className="hover:bg-white/[0.01] transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-4">
                      <img src={user.avatar} className="size-10 rounded-xl border border-white/10" alt="" />
                      <div>
                        <p className="text-sm font-bold text-slate-200">{user.name}</p>
                        <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">{user.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-xs text-slate-400">{user.dept}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex gap-1.5">
                      <span className="size-1.5 rounded-full bg-primary" title="Edit Access"></span>
                      <span className="size-1.5 rounded-full bg-emerald-500" title="View Logs"></span>
                      <span className="size-1.5 rounded-full bg-slate-700" title="No Billing Access"></span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <span className={`size-1.5 rounded-full ${user.lastSeen === 'Active now' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`}></span>
                      <span className="text-[10px] font-mono text-slate-500">{user.lastSeen}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 text-slate-600 hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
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
