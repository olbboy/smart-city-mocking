
import React, { useState } from 'react';

export const Onboarding: React.FC = () => {
  const [step, setStep] = useState(1);
  const STEPS = [
    { num: 1, label: 'Geo-Config', icon: 'public' },
    { num: 2, label: 'Data Sources', icon: 'hub' },
    { num: 3, label: 'AI Provision', icon: 'psychology' },
    { num: 4, label: 'Security', icon: 'security' },
    { num: 5, label: 'Deployment', icon: 'rocket_launch' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#101922] items-center justify-center p-8">
      <div className="w-full max-w-4xl glass-panel rounded-[40px] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col h-[700px] animate-fade-in">
        
        {/* Wizard Header / Progress */}
        <div className="p-8 border-b border-white/5 bg-background-dark/50">
          <div className="flex justify-between items-center mb-10 px-4">
            {STEPS.map((s, i) => (
              <React.Fragment key={s.num}>
                <div className="flex flex-col items-center gap-3 relative z-10">
                  <div className={`size-12 rounded-full flex items-center justify-center transition-all duration-500 ${step >= s.num ? 'bg-primary text-white shadow-[0_0_20px_rgba(19,127,236,0.5)]' : 'bg-surface-dark-highlight text-slate-600'}`}>
                    <span className="material-symbols-outlined text-2xl">{s.icon}</span>
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s.num ? 'text-white' : 'text-slate-600'}`}>{s.label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-0.5 mx-4 bg-surface-dark-highlight relative -top-6">
                    <div className="absolute inset-0 bg-primary transition-all duration-700 origin-left" style={{ transform: `scaleX(${step > s.num ? 1 : 0})` }}></div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
          
          <div className="text-center">
            <h2 className="text-2xl font-black text-white tracking-tight uppercase mb-2">Step {step}: {STEPS[step-1].label}</h2>
            <p className="text-sm text-slate-500">Configure the primary geographic parameters for the city node deployment.</p>
          </div>
        </div>

        {/* Wizard Content (Contextual for Step 1) */}
        <div className="flex-1 p-12 overflow-y-auto no-scrollbar flex flex-col items-center">
           {step === 1 && (
             <div className="w-full max-w-xl space-y-8 animate-fade-in">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">City/Node Identifier</label>
                  <input type="text" placeholder="e.g. HN-CENTRAL-SOC" className="w-full bg-background-dark border border-white/5 rounded-2xl py-4 px-6 text-white text-base focus:border-primary outline-none transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Primary Latitude</label>
                     <input type="text" defaultValue="21.0285" className="w-full bg-background-dark border border-white/5 rounded-2xl py-4 px-6 text-white text-base font-mono focus:border-primary outline-none" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Primary Longitude</label>
                     <input type="text" defaultValue="105.8542" className="w-full bg-background-dark border border-white/5 rounded-2xl py-4 px-6 text-white text-base font-mono focus:border-primary outline-none" />
                   </div>
                </div>
                <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex gap-4 items-start">
                  <span className="material-symbols-outlined text-primary text-3xl">info_i</span>
                  <p className="text-xs text-slate-400 leading-relaxed">System will auto-map regional infrastructure using these coordinates as the tactical center point.</p>
                </div>
             </div>
           )}
           {step > 1 && (
             <div className="flex flex-col items-center justify-center h-full text-center gap-4 opacity-50 grayscale animate-pulse">
                <span className="material-symbols-outlined text-7xl text-primary">terminal</span>
                <p className="text-white font-black uppercase tracking-widest">Awaiting Parameter Finalization...</p>
             </div>
           )}
        </div>

        {/* Wizard Footer */}
        <div className="p-8 border-t border-white/5 bg-background-dark/30 flex justify-between items-center">
          <button 
            onClick={() => setStep(prev => Math.max(1, prev - 1))}
            disabled={step === 1}
            className="px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 border border-white/10 hover:bg-white/5 transition-all disabled:opacity-30"
          >
            Back
          </button>
          
          <div className="flex gap-4">
             <button className="px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Skip for later</button>
             <button 
                onClick={() => setStep(prev => Math.min(STEPS.length, prev + 1))}
                className="px-10 py-3 rounded-2xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-[0_0_30px_rgba(19,127,236,0.3)] hover:scale-105 transition-all active:scale-95"
              >
                {step === STEPS.length ? 'Finalize Deploy' : 'Next Phase'}
              </button>
          </div>
        </div>

      </div>
    </div>
  );
};
