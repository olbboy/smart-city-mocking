
import React from 'react';

export const Algorithms: React.FC = () => {
  return (
    <div className="flex flex-col h-full bg-[#0b1219]">
      <header className="h-16 border-b border-surface-dark-highlight bg-surface-dark flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary">psychology</span>
          <h2 className="text-white font-bold text-lg uppercase tracking-tight">AI Engine Config <span className="text-text-secondary font-normal ml-2">v4.2.0-Core</span></h2>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">All Models Optimized</span>
        </div>
      </header>

      <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto no-scrollbar">
         {[
           { id: 'CV_CAR_01', name: 'Vehicle Recognition', icon: 'directions_car', desc: 'Classification of vehicle makes, models, and license plate extraction.' },
           { id: 'CV_FACE_04', name: 'Identity Engine', icon: 'face', desc: 'Secure biometric identification and access token matching.' },
           { id: 'CV_CROWD_9', name: 'Crowd Density', icon: 'groups', desc: 'Anomalous gathering detection and occupancy counting.' },
           { id: 'CV_SOUND_02', name: 'Audio Analytics', icon: 'audio_file', desc: 'Acoustic fingerprinting for glass breaks, gunshots, or screaming.' },
           { id: 'CV_FIRE_08', name: 'Thermal Imaging', icon: 'thermostat', desc: 'Infrared heat detection for preventative fire monitoring.' },
           { id: 'CV_OBJECT_5', name: 'Object Persistence', icon: 'shopping_bag', desc: 'Detecting abandoned items or suspicious packages.' }
         ].map((algo, i) => (
           <div key={i} className="bg-surface-dark p-6 rounded-3xl border border-surface-dark-highlight hover:border-primary/50 transition-all flex flex-col group shadow-xl">
              <div className="flex justify-between items-start mb-4">
                 <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">{algo.icon}</span>
                 </div>
                 <div className="flex flex-col items-end">
                    <span className="text-[9px] font-mono text-slate-600 mb-1">{algo.id}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-9 h-5 bg-background-dark peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                 </div>
              </div>
              <h3 className="text-white font-black text-sm uppercase tracking-widest mb-2">{algo.name}</h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-6 flex-1">{algo.desc}</p>
              
              <div className="space-y-4 pt-4 border-t border-white/5">
                 <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                       <span>Sensitivity</span>
                       <span className="text-primary font-mono">84%</span>
                    </div>
                    <div className="h-1 bg-background-dark rounded-full overflow-hidden">
                       <div className="h-full bg-primary" style={{ width: '84%' }}></div>
                    </div>
                 </div>
                 <button className="w-full py-2 rounded-xl text-[10px] font-black uppercase text-slate-500 hover:text-white border border-transparent hover:border-white/10 transition-all tracking-widest">
                    Advanced Tuning
                 </button>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};
