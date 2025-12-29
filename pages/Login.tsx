import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('admin@cvision.city');
  const [password, setPassword] = useState('••••••••');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background-dark relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-dark/50 to-background-dark"></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="glass-panel p-8 rounded-3xl shadow-2xl border border-white/10 flex flex-col items-center">
          {/* Logo */}
          <div className="size-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6 shadow-inner ring-1 ring-primary/30">
            <span className="material-symbols-outlined text-4xl">grid_view</span>
          </div>
          
          <div className="text-center mb-8">
            <h1 className="text-white text-3xl font-extrabold tracking-tight mb-1">C-VISION</h1>
            <p className="text-text-secondary text-sm font-medium tracking-wide uppercase">Smart City Control Interface</p>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1 tracking-wider">Access Identity</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-xl transition-colors group-focus-within:text-primary">
                  alternate_email
                </span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-background-dark/50 border border-surface-dark-highlight rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-slate-600"
                  placeholder="name@agency.gov"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1 tracking-wider">Security Key</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-xl transition-colors group-focus-within:text-primary">
                  lock
                </span>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-background-dark/50 border border-surface-dark-highlight rounded-xl py-3 pl-11 pr-4 text-white text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-slate-600"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] px-1">
              <label className="flex items-center gap-2 text-text-secondary cursor-pointer hover:text-white transition-colors">
                <input type="checkbox" className="size-3 rounded border-surface-dark-highlight bg-background-dark text-primary focus:ring-0" />
                <span>Keep session active</span>
              </label>
              <a href="#" className="text-primary hover:text-primary-hover font-bold transition-colors">Lost credentials?</a>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3.5 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group"
            >
              {isLoading ? (
                <span className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  <span>INITIALIZE SYSTEM</span>
                  <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 w-full text-center">
            <p className="text-[10px] text-slate-500 font-medium">
              Classified Access Only • Authorized Personnel Policy 402.B applies
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
