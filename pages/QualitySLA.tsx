import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
  { name: '01', recall: 94, precision: 88, fa: 0.2 },
  { name: '05', recall: 96, precision: 91, fa: 0.1 },
  { name: '10', recall: 92, precision: 93, fa: 0.4 },
  { name: '15', recall: 97, precision: 89, fa: 0.1 },
  { name: '20', recall: 95, precision: 94, fa: 0.2 },
  { name: '25', recall: 96, precision: 92, fa: 0.3 },
  { name: '30', recall: 98, precision: 90, fa: 0.1 },
];

export const QualitySLA: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#101922] overflow-hidden">
      <header className="p-6 border-b border-surface-dark-highlight shrink-0 flex justify-between items-center">
        <div>
            <h2 className="text-white text-2xl font-bold tracking-tight">Quality & SLA Metrics</h2>
            <p className="text-text-secondary text-sm">System performance audits and reliability tracking</p>
        </div>
        <div className="flex gap-2">
            <button className="bg-surface-dark-highlight h-10 px-4 rounded text-white text-sm font-medium">Download Audit Log</button>
            <button className="bg-primary h-10 px-4 rounded text-white text-sm font-bold">Calibration Mode</button>
        </div>
      </header>
      
      <div className="flex-1 p-6 overflow-y-auto no-scrollbar">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-surface-dark p-6 rounded-2xl border border-surface-dark-highlight shadow-sm">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Mean Recall</p>
                <h3 className="text-white text-3xl font-extrabold mb-2">96.2%</h3>
                <div className="flex items-center gap-2 text-emerald-500 text-[11px] font-bold">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span>
                    +1.2% vs Target
                </div>
            </div>
            <div className="bg-surface-dark p-6 rounded-2xl border border-surface-dark-highlight shadow-sm">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Precision</p>
                <h3 className="text-white text-3xl font-extrabold mb-2">91.1%</h3>
                <div className="flex items-center gap-2 text-emerald-500 text-[11px] font-bold">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span>
                    On Target
                </div>
            </div>
            <div className="bg-surface-dark p-6 rounded-2xl border border-surface-dark-highlight shadow-sm">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">False Alarm Rate</p>
                <h3 className="text-white text-3xl font-extrabold mb-2">0.8<span className="text-sm font-normal text-slate-500 ml-1">/day/alg</span></h3>
                <div className="flex items-center gap-2 text-red-500 text-[11px] font-bold">
                    <span className="material-symbols-outlined text-[16px]">warning</span>
                    Spike in Zone 4
                </div>
            </div>
            <div className="bg-surface-dark p-6 rounded-2xl border border-surface-dark-highlight shadow-sm">
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">AI Latency</p>
                <h3 className="text-white text-3xl font-extrabold mb-2">0.8<span className="text-sm font-normal text-slate-500 ml-1">s</span></h3>
                <div className="flex items-center gap-2 text-emerald-500 text-[11px] font-bold">
                    <span className="material-symbols-outlined text-[16px]">verified</span>
                    Optimal
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[400px]">
            <div className="bg-surface-dark rounded-2xl border border-surface-dark-highlight p-6 flex flex-col">
                <h3 className="text-white font-bold mb-6">Recall vs Precision Trend</h3>
                <div className="flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#233648" vertical={false} />
                            <XAxis dataKey="name" stroke="#526d85" fontSize={11} />
                            <YAxis stroke="#526d85" fontSize={11} />
                            <Tooltip contentStyle={{ backgroundColor: '#192633', border: '1px solid #233648' }} />
                            <Area type="monotone" dataKey="recall" stroke="#137fec" fill="#137fec33" strokeWidth={3} />
                            <Area type="monotone" dataKey="precision" stroke="#8b5cf6" fill="#8b5cf633" strokeWidth={3} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="bg-surface-dark rounded-2xl border border-surface-dark-highlight p-6 flex flex-col">
                <h3 className="text-white font-bold mb-6">Algorithm Confidence Breakdown</h3>
                <div className="flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#233648" vertical={false} />
                            <XAxis dataKey="name" stroke="#526d85" fontSize={11} />
                            <YAxis stroke="#526d85" fontSize={11} />
                            <Tooltip contentStyle={{ backgroundColor: '#192633', border: '1px solid #233648' }} />
                            <Bar dataKey="fa" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
