import React from 'react';

export const ParkingViolations: React.FC = () => {
  return (
    <div className="flex h-full bg-[#0d1319]">
        <div className="w-80 border-r border-surface-dark-highlight flex flex-col shrink-0 bg-surface-dark">
            <div className="p-4 border-b border-surface-dark-highlight">
                <h3 className="text-white font-bold mb-4">Violation Stream</h3>
                <div className="space-y-2">
                    <button className="w-full text-left p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                        <p className="text-red-500 text-[10px] font-bold uppercase tracking-tighter">Illegal Parking (Car)</p>
                        <p className="text-white text-sm font-bold">30A-921.44</p>
                        <p className="text-slate-500 text-[10px]">Just now • Ward 5</p>
                    </button>
                    <button className="w-full text-left p-3 rounded-lg bg-surface-dark-highlight/50 border border-surface-dark-highlight">
                        <p className="text-orange-400 text-[10px] font-bold uppercase tracking-tighter">Obstruction</p>
                        <p className="text-white text-sm font-bold">51C-122.90</p>
                        <p className="text-slate-500 text-[10px]">12m ago • Central</p>
                    </button>
                </div>
            </div>
        </div>

        <div className="flex-1 flex flex-col">
            <div className="h-16 border-b border-surface-dark-highlight flex items-center justify-between px-8 bg-surface-dark">
                <div className="flex items-center gap-6">
                    <h2 className="text-xl font-bold text-white">Violation Case Queue</h2>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold">Live</span>
                        <span className="px-3 py-1 rounded-full bg-white/5 text-slate-400 text-[11px]">Archived</span>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="bg-primary text-white h-9 px-4 rounded text-sm font-bold shadow-lg shadow-blue-900/20">Generate Tickets</button>
                </div>
            </div>

            <div className="p-8 overflow-y-auto no-scrollbar">
                <table className="w-full text-left border-separate border-spacing-y-3">
                    <thead>
                        <tr className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                            <th className="px-4 pb-2">Case ID</th>
                            <th className="px-4 pb-2">Plate</th>
                            <th className="px-4 pb-2">Violation</th>
                            <th className="px-4 pb-2">Location</th>
                            <th className="px-4 pb-2">Confidence</th>
                            <th className="px-4 pb-2 text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[1, 2, 3, 4, 5].map(i => (
                            <tr key={i} className="bg-surface-dark hover:bg-surface-dark-highlight group cursor-pointer transition-colors shadow-sm">
                                <td className="px-4 py-4 rounded-l-xl text-sm font-bold text-white border-y border-l border-white/5">#V-{1020 + i}</td>
                                <td className="px-4 py-4 text-sm text-slate-300 font-mono border-y border-white/5">29A-4{i}2.11</td>
                                <td className="px-4 py-4 text-sm text-slate-300 border-y border-white/5">Illegal Parking</td>
                                <td className="px-4 py-4 text-sm text-slate-300 border-y border-white/5">Main St Sector 4</td>
                                <td className="px-4 py-4 border-y border-white/5">
                                    <div className="w-24 h-1.5 bg-background-dark rounded-full overflow-hidden">
                                        <div className="h-full bg-primary" style={{ width: '92%' }}></div>
                                    </div>
                                </td>
                                <td className="px-4 py-4 rounded-r-xl text-right border-y border-r border-white/5">
                                    <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider">Verified</span>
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
