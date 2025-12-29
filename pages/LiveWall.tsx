import React, { useState } from 'react';

interface LayoutConfig {
  id: string;
  name: string;
  cameraIds: string[];
}

export const LiveWall: React.FC = () => {
  const [cameras] = useState([
    { id: 'cam-01', name: 'GA-01 Entrance', status: 'ONLINE', health: '100%', signal: 'RTSP 1080p' },
    { id: 'cam-02', name: 'GA-02 Main St', status: 'ONLINE', health: '98%', signal: 'RTSP 1080p' },
    { id: 'cam-03', name: 'GA-03 Station', status: 'DEGRADED', health: '45%', signal: 'Jitter' },
    { id: 'cam-04', name: 'GA-04 Park', status: 'ONLINE', health: '100%', signal: 'UDP 4K' },
    { id: 'cam-05', name: 'GA-05 Plaza', status: 'OFFLINE', health: '0%', signal: 'No Signal' },
    { id: 'cam-06', name: 'GA-06 Bridge', status: 'ONLINE', health: '100%', signal: 'RTSP 720p' },
    { id: 'cam-07', name: 'GA-07 Harbor', status: 'ONLINE', health: '92%', signal: 'ONVIF 1080p' },
    { id: 'cam-08', name: 'GA-08 Market', status: 'ONLINE', health: '100%', signal: 'RTSP 1080p' },
  ]);

  const [layouts, setLayouts] = useState<LayoutConfig[]>([
    { id: 'all', name: 'Default Grid', cameraIds: ['cam-01', 'cam-02', 'cam-03', 'cam-04', 'cam-05', 'cam-06', 'cam-07', 'cam-08'] }
  ]);
  const [activeLayoutId, setActiveLayoutId] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLayoutName, setNewLayoutName] = useState('');
  const [selectedCamIds, setSelectedCamIds] = useState<string[]>([]);
  
  // Filtering state
  const [camStatusFilter, setCamStatusFilter] = useState<'ALL' | 'ONLINE' | 'DEGRADED' | 'OFFLINE'>('ALL');
  const [camSearchQuery, setCamSearchQuery] = useState('');

  const activeLayout = layouts.find(l => l.id === activeLayoutId) || layouts[0];
  const displayedCameras = cameras.filter(cam => activeLayout.cameraIds.includes(cam.id));

  const filteredCameras = cameras.filter(cam => {
    const matchesStatus = camStatusFilter === 'ALL' || cam.status === camStatusFilter;
    const matchesSearch = cam.name.toLowerCase().includes(camSearchQuery.toLowerCase()) || 
                          cam.id.toLowerCase().includes(camSearchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleSaveLayout = () => {
    if (!newLayoutName.trim() || selectedCamIds.length === 0) return;
    const newLayout: LayoutConfig = {
      id: Date.now().toString(),
      name: newLayoutName,
      cameraIds: [...selectedCamIds]
    };
    setLayouts([...layouts, newLayout]);
    setActiveLayoutId(newLayout.id);
    setIsModalOpen(false);
    setNewLayoutName('');
    setSelectedCamIds([]);
  };

  const toggleCamSelection = (id: string) => {
    setSelectedCamIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'ONLINE':
        return { color: 'text-green-500', icon: 'check_circle', bg: 'bg-green-500/10' };
      case 'DEGRADED':
        return { color: 'text-yellow-500', icon: 'report_problem', bg: 'bg-yellow-500/10' };
      case 'OFFLINE':
        return { color: 'text-red-500', icon: 'cancel', bg: 'bg-red-500/10' };
      default:
        return { color: 'text-slate-500', icon: 'help', bg: 'bg-slate-500/10' };
    }
  };

  return (
    <div className="flex h-full bg-[#101922] relative">
      {/* Sidebar */}
      <div className="w-72 border-r border-surface-dark-highlight flex flex-col shrink-0">
        <div className="p-4 border-b border-surface-dark-highlight flex justify-between items-center bg-surface-dark">
            <h3 className="font-bold text-white text-sm">Custom Layouts</h3>
        </div>
        <div className="p-2 space-y-1 overflow-y-auto no-scrollbar max-h-48 border-b border-surface-dark-highlight">
            {layouts.map(layout => (
                <button
                    key={layout.id}
                    onClick={() => setActiveLayoutId(layout.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                        activeLayoutId === layout.id 
                        ? 'bg-primary text-white shadow-lg shadow-blue-900/20' 
                        : 'text-text-secondary hover:bg-surface-dark-highlight hover:text-white'
                    }`}
                >
                    <span className="truncate">{layout.name}</span>
                    <span className="opacity-50 text-[10px]">{layout.cameraIds.length} feeds</span>
                </button>
            ))}
        </div>

        <div className="p-4 bg-surface-dark border-b border-surface-dark-highlight">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-white text-sm">Device Inventory</h3>
              <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-400 font-mono">{filteredCameras.length} NODES</span>
            </div>
            
            {/* Filtering UI */}
            <div className="space-y-3">
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-2.5 top-1.5 text-slate-500 text-[18px] group-focus-within:text-primary transition-colors">search</span>
                <input 
                  type="text" 
                  value={camSearchQuery}
                  onChange={(e) => setCamSearchQuery(e.target.value)}
                  placeholder="Filter by name or ID..."
                  className="w-full bg-[#0b1219] border border-surface-dark-highlight rounded-lg pl-9 pr-3 py-1.5 text-[11px] text-white focus:outline-none focus:border-primary transition-colors placeholder:text-slate-600"
                />
              </div>
              <div className="flex gap-1">
                {(['ALL', 'ONLINE', 'DEGRADED', 'OFFLINE'] as const).map(status => (
                  <button
                    key={status}
                    onClick={() => setCamStatusFilter(status)}
                    className={`flex-1 py-1 rounded text-[9px] font-black tracking-tighter uppercase border transition-all ${
                      camStatusFilter === status 
                      ? 'bg-primary border-primary text-white' 
                      : 'bg-background-dark border-surface-dark-highlight text-slate-500 hover:text-white hover:border-slate-600'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto no-scrollbar bg-[#0b1219]/30">
            {filteredCameras.map((cam, i) => {
                const config = getStatusConfig(cam.status);
                return (
                    <div key={i} className="px-4 py-4 border-b border-surface-dark-highlight hover:bg-surface-dark transition-colors cursor-pointer group">
                        <div className="flex items-center gap-3 mb-2">
                            <span className={`material-symbols-outlined text-[18px] ${config.color}`}>
                                {config.icon}
                            </span>
                            <div className="flex-1 min-w-0">
                                <span className="text-sm font-bold text-slate-300 group-hover:text-white truncate block">{cam.name}</span>
                            </div>
                            <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-sm ${config.bg} ${config.color} border border-current/10`}>
                                {cam.status}
                            </span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-slate-500 pl-7">
                            <span className="flex items-center gap-1">
                                <span className="material-symbols-outlined text-[12px]">settings_input_antenna</span>
                                {cam.signal}
                            </span>
                            <span className="font-mono">Health: {cam.health}</span>
                        </div>
                    </div>
                );
            })}
            {filteredCameras.length === 0 && (
              <div className="p-10 text-center">
                <span className="material-symbols-outlined text-3xl text-slate-700 mb-2">find_in_page</span>
                <p className="text-[10px] text-slate-500 uppercase font-bold">No cameras match criteria</p>
              </div>
            )}
        </div>
        <div className="p-4 bg-background-dark border-t border-surface-dark-highlight">
            <div className="flex justify-between text-[10px] text-slate-500 mb-2">
                <span>Network Load</span>
                <span>42.1 MB/s</span>
            </div>
            <div className="h-1 bg-surface-dark rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[65%] shadow-[0_0_8px_rgba(19,127,236,0.5)]"></div>
            </div>
        </div>
      </div>
      
      {/* Main View */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-surface-dark-highlight flex items-center justify-between px-6 shrink-0 bg-surface-dark">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">view_quilt</span>
                    <h2 className="text-white font-bold tracking-tight">SOC Camera Wall <span className="text-text-secondary font-normal ml-2">/ {activeLayout.name}</span></h2>
                </div>
            </div>
            <div className="flex gap-2">
                <button className="h-8 px-4 rounded bg-surface-dark-highlight text-white text-xs font-bold border border-white/5 hover:bg-[#324d67] transition-colors">Refresh All</button>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="h-8 px-4 rounded bg-primary text-white text-xs font-bold hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all active:scale-95"
                >
                  + Add Layout
                </button>
            </div>
        </header>
        
        <div className="flex-1 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-y-auto no-scrollbar bg-background-dark/30">
            {displayedCameras.map((cam, i) => {
                const config = getStatusConfig(cam.status);
                const resolution = cam.signal.split(' ')[1] || '1080p';
                return (
                    <div key={cam.id} className="aspect-video bg-black rounded-xl border border-surface-dark-highlight relative overflow-hidden group shadow-xl animate-fade-in">
                        {cam.status === 'OFFLINE' ? (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-700 bg-slate-900/50">
                                <span className="material-symbols-outlined text-5xl mb-3">videocam_off</span>
                                <span className="text-xs font-black tracking-widest">SIGNAL INTERRUPTED</span>
                                <button className="mt-4 px-3 py-1 bg-white/5 hover:bg-white/10 text-[10px] text-slate-400 rounded-lg border border-white/5">Re-sync Connection</button>
                            </div>
                        ) : (
                            <>
                                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=600')] bg-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 opacity-80 group-hover:opacity-60 transition-opacity"></div>
                            </>
                        )}
                        
                        <div className="absolute top-3 left-3 flex gap-2 items-center z-10">
                            <span className={`bg-black/60 backdrop-blur px-2 py-1 rounded-md text-[9px] font-black border border-white/10 flex items-center gap-1.5 ${config.color}`}>
                                <span className={`size-1.5 rounded-full ${cam.status === 'OFFLINE' ? 'bg-red-500' : 'bg-current animate-pulse'}`}></span>
                                {cam.status}
                            </span>
                            <span className="bg-black/40 backdrop-blur px-2 py-1 rounded-md text-[9px] font-mono text-slate-400 border border-white/10">
                                {cam.signal.split(' ')[0]}
                            </span>
                        </div>

                        {/* Diagnostics Tooltip (HUD Overlay) */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                            <div className="glass-panel p-3 rounded-xl border border-white/20 shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-300">
                                <div className="flex flex-col gap-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-300 min-w-[120px]">
                                    <div className="flex justify-between items-center gap-4">
                                        <span className="text-primary/70">Node ID</span>
                                        <span className="text-white font-mono">{cam.id.toUpperCase()}</span>
                                    </div>
                                    <div className="flex justify-between items-center gap-4">
                                        <span className="text-primary/70">Resolution</span>
                                        <span className="text-white font-mono">{resolution}</span>
                                    </div>
                                    <div className="flex justify-between items-center gap-4">
                                        <span className="text-primary/70">Signal</span>
                                        <span className="text-white font-mono">94% (-62dBm)</span>
                                    </div>
                                    <div className="flex justify-between items-center gap-4 border-t border-white/10 mt-1 pt-1.5">
                                        <span className="text-primary/70">Latent.</span>
                                        <span className="text-white font-mono">124ms</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                            <button className="size-7 bg-white/10 backdrop-blur hover:bg-white/20 rounded-md flex items-center justify-center text-white transition-colors pointer-events-auto">
                                <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                            </button>
                        </div>

                        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between z-10">
                            <div className="min-w-0">
                                <p className="text-white text-xs font-bold truncate drop-shadow-md">{cam.name}</p>
                                <p className="text-[10px] text-slate-400 font-medium">CAM-ID: #{1000 + i}</p>
                            </div>
                            <div className="size-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-[20px] fill">play_arrow</span>
                            </div>
                        </div>
                    </div>
                );
            })}
            {displayedCameras.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-text-secondary">
                <span className="material-symbols-outlined text-6xl mb-4 opacity-20">videocam_off</span>
                <p>No cameras configured for this layout.</p>
              </div>
            )}
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass-panel w-full max-w-md p-6 rounded-3xl border border-white/10 shadow-2xl flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-white text-xl font-bold">Configure Layout</h3>
                <p className="text-text-secondary text-xs">Create a custom arrangement of feeds</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-text-secondary hover:text-white transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Layout Name</label>
              <input 
                type="text" 
                value={newLayoutName}
                onChange={(e) => setNewLayoutName(e.target.value)}
                placeholder="e.g. North Gate Monitor"
                className="w-full bg-background-dark/50 border border-surface-dark-highlight rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Select Feeds ({selectedCamIds.length})</label>
              <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-2 no-scrollbar">
                {cameras.map(cam => (
                  <button
                    key={cam.id}
                    onClick={() => toggleCamSelection(cam.id)}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                      selectedCamIds.includes(cam.id)
                      ? 'bg-primary/20 border-primary text-white'
                      : 'bg-surface-dark/50 border-surface-dark-highlight text-text-secondary hover:border-white/20'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {selectedCamIds.includes(cam.id) ? 'check_box' : 'check_box_outline_blank'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{cam.name}</p>
                      <p className="text-[10px] opacity-60">{cam.signal}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 rounded-xl text-white font-bold text-sm bg-surface-dark-highlight hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveLayout}
                disabled={!newLayoutName.trim() || selectedCamIds.length === 0}
                className="flex-1 py-3 rounded-xl text-white font-bold text-sm bg-primary hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Layout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
