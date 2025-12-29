
import React from 'react';

export const Deployment: React.FC = () => {
  const NODES = [
    { region: 'HN-CENTRAL-01', status: 'Healthy', cpu: '42%', mem: '12GB', cluster: 'k8s-prod-a', type: 'Bare Metal' },
    { region: 'HN-WEST-02', status: 'Under Load', cpu: '88%', mem: '28GB', cluster: 'k8s-prod-b', type: 'AWS EKS' },
    { region: 'HN-EAST-EDGE-09', status: 'Healthy', cpu: '12%', mem: '4GB', cluster: 'edge-cluster-main', type: 'On-Premise' },
    { region: 'VN-SG-REGION-BACKUP', status: 'Standby', cpu: '2%', mem: '1GB', cluster: 'gcp-backup-region', type: 'GCP Compute' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">dns</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">Deployment Clusters <span className="text-text-secondary font-normal ml-2">Infra Status</span></h2>
        </div>
        <div className="flex gap-2">
           <button className="h-9 px-4 rounded-lg bg-surface-dark-highlight text-white text-[10px] font-black uppercase tracking-widest border border-white/10 transition-colors hover:bg-white/5">Terminal Access</button>
           <button className="h-9 px-4 rounded-lg bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg">New Node +</button>
        </div>
      </header>

      <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {NODES.map((node, i) => (
            <div key={i} className="bg-surface-dark rounded-3xl border border-white/5 p-8 flex flex-col gap-6 group hover:border-primary/20 transition-all shadow-2xl relative overflow-hidden">
               <div className={`absolute top-0 right-0 p-6 flex items-center gap-2`}>
                  <div className={`size-2 rounded-full ${node.status === 'Healthy' ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : node.status === 'Under Load' ? 'bg-orange-500 shadow-[0_0_10px_#f59e0b]' : 'bg-slate-500'}`}></div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${node.status === 'Healthy' ? 'text-emerald-500' : 'text-orange-500'}`}>{node.status}</span>
               </div>
               
               <div>
                  <h3 className="text-white font-black text-xl tracking-tight mb-1">{node.region}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                    <span className="material-symbols-outlined text-sm">cloud</span> {node.type} • {node.cluster}
                  </div>
               </div>

               <div className="grid grid-cols-3 gap-8">
                  <div className="flex flex-col gap-2">
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Compute Load</p>
                     <div className="flex items-end justify-between">
                        <span className="text-xl font-mono text-white font-bold">{node.cpu}</span>
                        <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden mb-1">
                           <div className={`h-full ${parseInt(node.cpu) > 80 ? 'bg-orange-500' : 'bg-primary'}`} style={{ width: node.cpu }}></div>
                        </div>
                     </div>
                  </div>
                  <div className="flex flex-col gap-2">
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Memory Util.</p>
                     <div className="flex items-end justify-between">
                        <span className="text-xl font-mono text-white font-bold">{node.mem}</span>
                        <span className="material-symbols-outlined text-slate-700 text-lg mb-0.5">memory</span>
                     </div>
                  </div>
                  <div className="flex flex-col gap-2">
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Latency</p>
                     <div className="flex items-end justify-between">
                        <span className="text-xl font-mono text-white font-bold">12ms</span>
                        <span className="material-symbols-outlined text-emerald-500 text-lg mb-0.5 animate-pulse">check_circle</span>
                     </div>
                  </div>
               </div>

               <div className="pt-6 border-t border-white/5 flex gap-3">
                  <button className="flex-1 py-3 rounded-2xl bg-white/5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:bg-white/10 transition-all">Cluster Logs</button>
                  <button className="flex-1 py-3 rounded-2xl bg-primary/10 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary hover:text-white transition-all">Scaling Config</button>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
