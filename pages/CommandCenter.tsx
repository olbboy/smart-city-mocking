
import React, { useState, useEffect, useRef, useMemo } from 'react';
import L from 'leaflet';
import { Severity } from '../types';

type ViewMode = 'live' | 'investigation';

interface TacticalPoint {
  id: string;
  type: 'INCIDENT' | 'UNIT' | 'CAMERA';
  severity?: Severity;
  label: string;
  lat: number;
  lng: number;
  status: string;
  details: string;
  time?: string;
  playbookStep?: number;
  isDispatching?: boolean;
}

const INITIAL_MOCK_DATA: TacticalPoint[] = [
  // Incidents
  { id: 'INC-902', type: 'INCIDENT', severity: 'CRITICAL', label: 'Smoke Detected', lat: 21.0285, lng: 105.8542, status: 'NEW', details: 'Node GA-07 reports class-C smoke signature in industrial sector.', time: '10:20:14', playbookStep: 0 },
  { id: 'INC-881', type: 'INCIDENT', severity: 'HIGH', label: 'Unauthorized Drone', lat: 21.0367, lng: 105.8347, status: 'TRACKING', details: 'UAV signature detected in restricted government airspace.', time: '10:18:02', playbookStep: 0 },
  { id: 'INC-412', type: 'INCIDENT', severity: 'MEDIUM', label: 'Water Pressure Drop', lat: 21.0123, lng: 105.8678, status: 'ASSIGNED', details: 'Main pipe pressure fluctuation in Ward 8.', time: '10:15:33', playbookStep: 1 },
  // Units
  { id: 'UNIT-402', type: 'UNIT', label: 'Patrol 402', lat: 21.0315, lng: 105.8442, status: 'PATROLLING', details: 'Mobile unit moving at 42km/h.' },
  { id: 'UNIT-109', type: 'UNIT', label: 'Patrol 109', lat: 21.0223, lng: 105.8628, status: 'STATIONARY', details: 'Unit currently on standby at sector hub.' },
  // Cameras
  { id: 'CAM-01', type: 'CAMERA', label: 'GA-01 North Gate', lat: 21.0385, lng: 105.8512, status: 'ONLINE', details: 'Live RTSP Stream 1080p' },
];

export const CommandCenter: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerLayersRef = useRef<Record<string, L.LayerGroup>>({});
  const heatmapLayerRef = useRef<L.LayerGroup | null>(null);

  const [viewMode, setViewMode] = useState<ViewMode>('live');
  const [tacticalPoints, setTacticalPoints] = useState<TacticalPoint[]>(INITIAL_MOCK_DATA);
  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);
  const [activeLayers, setActiveLayers] = useState<string[]>(['incidents', 'units', 'cameras', 'heatmap']);
  const [ticker, setTicker] = useState<string[]>(['SYS_BOOT_READY', 'GIS_LOCKED', 'AIGRID_OPTIMIZED']);
  const [timeRange, setTimeRange] = useState(100);

  const selectedPoint = useMemo(() => 
    tacticalPoints.find(p => p.id === selectedPointId) || null
  , [selectedPointId, tacticalPoints]);

  // 1. Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    mapRef.current = L.map(mapContainerRef.current, {
      zoomControl: false,
      attributionControl: false,
      fadeAnimation: true
    }).setView([21.0285, 105.8542], 14);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 20
    }).addTo(mapRef.current);

    markerLayersRef.current.incidents = L.layerGroup().addTo(mapRef.current);
    markerLayersRef.current.units = L.layerGroup().addTo(mapRef.current);
    markerLayersRef.current.cameras = L.layerGroup().addTo(mapRef.current);
    heatmapLayerRef.current = L.layerGroup().addTo(mapRef.current);

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  // 2. Synchronize Layers and Markers
  useEffect(() => {
    if (!mapRef.current) return;

    (Object.values(markerLayersRef.current) as L.LayerGroup[]).forEach(group => group.clearLayers());
    if (heatmapLayerRef.current) heatmapLayerRef.current.clearLayers();

    tacticalPoints.forEach(point => {
      const layerId = point.type.toLowerCase() + 's';
      const group = markerLayersRef.current[layerId];
      
      if (activeLayers.includes(layerId) && group) {
        const color = point.severity === 'CRITICAL' ? '#ef4444' : 
                      point.severity === 'HIGH' ? '#f59e0b' :
                      point.type === 'UNIT' ? '#137fec' : '#94a3b8';

        const icon = L.divIcon({
          className: 'custom-tactical-marker',
          html: `
            <div class="relative flex items-center justify-center ${selectedPointId === point.id ? 'z-[999]' : ''}">
              ${(point.severity === 'CRITICAL' || point.severity === 'HIGH') ? 
                `<div class="absolute inset-0 rounded-full animate-ping opacity-30" style="background-color: ${color}; width: 32px; height: 32px; left: -8px; top: -8px;"></div>` : ''}
              <div class="size-6 rounded-lg rotate-45 flex items-center justify-center border-2 shadow-2xl transition-all duration-300 ${selectedPointId === point.id ? 'scale-150 ring-4 ring-white/20' : 'hover:scale-125'}" 
                   style="background-color: ${color}44; border-color: ${color}; color: ${color};">
                <span class="material-symbols-outlined text-[14px] -rotate-45">
                  ${point.type === 'UNIT' ? 'local_police' : point.type === 'CAMERA' ? 'videocam' : 'priority_high'}
                </span>
              </div>
            </div>
          `,
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        });

        L.marker([point.lat, point.lng], { icon })
          .addTo(group)
          .on('click', () => handlePointSelection(point));
      }

      // Add Heatmap points
      if (activeLayers.includes('heatmap') && point.type === 'INCIDENT') {
        const radius = point.severity === 'CRITICAL' ? 300 : point.severity === 'HIGH' ? 200 : 100;
        const color = point.severity === 'CRITICAL' ? '#ef4444' : '#f59e0b';
        L.circle([point.lat, point.lng], {
          radius,
          color: 'transparent',
          fillColor: color,
          fillOpacity: 0.1,
          interactive: false
        }).addTo(heatmapLayerRef.current!);
      }
    });
  }, [activeLayers, tacticalPoints, selectedPointId]);

  // 3. Simulated Telemetry Ticker
  useEffect(() => {
    const interval = setInterval(() => {
      const logs = ['NODE_PING_12ms', 'TRAFFIC_FLOW_STABLE', 'SLA_STATUS_NOMINAL', 'ENCRYPTION_OK', 'GRID_UPTIME_99%'];
      setTicker(prev => [logs[Math.floor(Math.random() * logs.length)], ...prev].slice(0, 8));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // 4. Interaction Logic
  const handlePointSelection = (point: TacticalPoint) => {
    setSelectedPointId(point.id);
    if (point.type === 'INCIDENT') {
      mapRef.current?.flyTo([point.lat, point.lng], 17, { duration: 1.2 });
    } else {
      mapRef.current?.panTo([point.lat, point.lng]);
    }
  };

  const handleGlobalReset = () => {
    setSelectedPointId(null);
    mapRef.current?.flyTo([21.0285, 105.8542], 14, { duration: 1.5 });
  };

  const handleDispatch = (id: string) => {
    setTacticalPoints(prev => prev.map(p => 
      p.id === id ? { ...p, status: 'DISPATCHING', isDispatching: true, playbookStep: 1 } : p
    ));
    setTicker(prev => [`UNIT_402_ENROUTE_${id}`, ...prev]);
    setTimeout(() => {
      setTacticalPoints(prev => prev.map(p => 
        p.id === id ? { ...p, status: 'ON_SCENE', isDispatching: false, playbookStep: 2 } : p
      ));
    }, 3000);
  };

  const toggleLayer = (id: string) => {
    setActiveLayers(prev => prev.includes(id) ? prev.filter(l => l !== id) : [...prev, id]);
  };

  return (
    <div className="flex h-full bg-background-dark text-white overflow-hidden font-display select-none">
      
      {/* LEFT: TACTICAL CONTROL */}
      <aside className="w-72 border-r border-surface-dark-highlight bg-surface-dark flex flex-col shrink-0 z-30 shadow-2xl">
        <div className="p-5 border-b border-surface-dark-highlight bg-background-dark/30">
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-primary text-[20px]">scope</span>
            <h3 className="text-xs font-black uppercase tracking-[0.2em]">City Scope</h3>
          </div>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">HN-GLOBAL • Sector 4, 8, 12</p>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-8">
          <section className="space-y-4">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Digital Twin Layers</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'incidents', label: 'Events', icon: 'notifications_active' },
                { id: 'units', label: 'Patrol', icon: 'local_police' },
                { id: 'cameras', label: 'Cameras', icon: 'videocam' },
                { id: 'heatmap', label: 'Thermal', icon: 'grain' }
              ].map(layer => (
                <button 
                  key={layer.id}
                  onClick={() => toggleLayer(layer.id)}
                  className={`flex items-center gap-2 p-2 rounded-xl border text-[10px] font-bold transition-all ${activeLayers.includes(layer.id) ? 'bg-primary/20 border-primary text-primary shadow-lg shadow-primary/10' : 'bg-background-dark border-white/5 text-slate-500 hover:text-slate-300'}`}
                >
                  <span className="material-symbols-outlined text-[16px]">{layer.icon}</span>
                  {layer.label}
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-3">
             <div className="glass-panel p-4 rounded-2xl border border-white/5 group hover:border-primary/30 transition-all cursor-default">
                <p className="text-[9px] text-slate-500 font-black uppercase mb-1">Queue Health</p>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl font-black text-white">12</h3>
                  <span className="text-[9px] text-red-500 font-black animate-pulse">ACTION REQ.</span>
                </div>
             </div>
             <div className="glass-panel p-4 rounded-2xl border border-white/5 group hover:border-primary/30 transition-all cursor-default">
                <p className="text-[9px] text-slate-500 font-black uppercase mb-1">A.I. Latency</p>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-2xl font-black text-white">0.8<span className="text-xs">s</span></h3>
                  <span className="text-[9px] text-emerald-500 font-black uppercase">OPTIMAL</span>
                </div>
             </div>
          </section>
        </div>

        <div className="h-40 bg-background-dark/50 border-t border-white/5 p-4 font-mono text-[9px] space-y-1 overflow-hidden">
           {ticker.map((log, i) => (
             <div key={i} className={`flex items-center gap-2 transition-all duration-700 ${i === 0 ? 'text-primary' : 'text-slate-600 opacity-40'}`}>
                <span>[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                <span className="truncate">{log}</span>
             </div>
           ))}
        </div>
      </aside>

      {/* CENTER: GIS CANVAS */}
      <main className="flex-1 relative flex flex-col min-w-0 bg-black">
        {/* Tactical Breadcrumbs (New Feature) */}
        <div className={`absolute top-24 left-8 z-[450] transition-all duration-500 ${selectedPointId ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
           <div className="flex items-center gap-2 px-3 py-1.5 glass-panel rounded-xl border border-white/10 shadow-2xl backdrop-blur-3xl group">
              <button 
                onClick={handleGlobalReset}
                className="text-[9px] font-black text-slate-500 uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">public</span>
                Global Grid
              </button>
              <span className="material-symbols-outlined text-[12px] text-slate-700">chevron_right</span>
              <button 
                onClick={() => mapRef.current?.flyTo([selectedPoint?.lat || 21.0285, selectedPoint?.lng || 105.8542], 14)}
                className="text-[9px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
              >
                Sector HN
              </button>
              {selectedPoint && (
                <>
                  <span className="material-symbols-outlined text-[12px] text-slate-700">chevron_right</span>
                  <div className="text-[9px] font-black text-primary uppercase tracking-widest animate-fade-in flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
                    {selectedPoint.id}
                  </div>
                </>
              )}
           </div>
        </div>

        {/* HUD Overlay Map Header */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[400] w-[90%] max-w-2xl flex items-center gap-4 pointer-events-none">
           <div className="flex-1 bg-surface-dark/90 backdrop-blur-xl border border-white/10 rounded-2xl p-2 pointer-events-auto shadow-2xl flex items-center justify-between">
              <div className="flex items-center gap-3 px-2">
                 <div className="flex flex-col">
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">Map State</span>
                    <span className="text-sm font-bold text-white tracking-tight">SOC_LOCKED</span>
                 </div>
                 <div className="h-6 w-px bg-white/10"></div>
                 <div className="flex items-center gap-2 text-emerald-500">
                    <span className="material-symbols-outlined text-[18px] animate-pulse">verified_user</span>
                    <span className="text-[10px] font-mono">ENC_ACTIVE</span>
                 </div>
              </div>
              
              <div className="flex bg-background-dark/50 p-1 rounded-xl gap-1">
                 {(['live', 'investigation'] as ViewMode[]).map(mode => (
                   <button 
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === mode ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                   >
                     {mode}
                   </button>
                 ))}
              </div>
           </div>
        </div>

        {/* GIS Map Container */}
        <div ref={mapContainerRef} className="flex-1 w-full h-full z-0 cursor-crosshair" />

        {/* Bottom Time Travel Bar */}
        <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 z-[400] transition-all duration-500 ${viewMode === 'investigation' ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
           <div className="glass-panel p-5 rounded-[32px] border border-white/10 shadow-2xl flex flex-col gap-4 backdrop-blur-3xl">
              <div className="flex items-center justify-between px-2">
                 <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">history</span>
                    <h4 className="text-xs font-black text-white uppercase tracking-widest">Investigation Playback</h4>
                 </div>
                 <span className="text-[10px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">TIME_TRK_0912</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={timeRange}
                onChange={(e) => setTimeRange(parseInt(e.target.value))}
                className="w-full h-2 bg-background-dark rounded-full appearance-none accent-primary cursor-pointer hover:h-3 transition-all" 
              />
              <div className="flex justify-between text-[8px] font-mono text-slate-600 uppercase tracking-[0.2em] px-2">
                 <span>- 24 Hours</span>
                 <span>- 12 Hours</span>
                 <span>- 06 Hours</span>
                 <span className="text-primary font-black">Live Sync</span>
              </div>
           </div>
        </div>

        {/* GIS Tools */}
        <div className="absolute bottom-6 right-6 z-[400] flex flex-col gap-3">
           <div className="glass-panel p-1 rounded-2xl border border-white/10 flex flex-col gap-1 shadow-2xl pointer-events-auto">
              <button onClick={() => mapRef.current?.zoomIn()} className="size-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"><span className="material-symbols-outlined">add</span></button>
              <button onClick={() => mapRef.current?.zoomOut()} className="size-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"><span className="material-symbols-outlined">remove</span></button>
           </div>
           <button onClick={() => handleGlobalReset()} className="size-12 rounded-2xl glass-panel border border-white/10 flex items-center justify-center text-primary shadow-2xl pointer-events-auto hover:scale-105 active:scale-95 transition-all">
              <span className="material-symbols-outlined text-[24px]">center_focus_weak</span>
           </button>
        </div>
      </main>

      {/* RIGHT: LIVE FEED & MISSION INTELLIGENCE */}
      <aside className={`w-96 border-l border-surface-dark-highlight flex flex-col z-30 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] transition-all duration-500 ${selectedPoint ? 'bg-[#151e29]' : 'bg-surface-dark'}`}>
        {!selectedPoint ? (
          /* LIVE FEED STREAM */
          <div className="flex flex-col h-full animate-fade-in">
             <header className="p-6 border-b border-surface-dark-highlight bg-background-dark/30 flex justify-between items-center">
                <div className="flex flex-col">
                   <h3 className="text-sm font-black text-white uppercase tracking-widest leading-none">Live Dispatch</h3>
                   <span className="text-[9px] text-primary font-bold tracking-[0.2em] mt-1.5 uppercase">Triage Queue</span>
                </div>
                <div className="size-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500 border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                   <span className="material-symbols-outlined text-[18px] animate-pulse">crisis_alert</span>
                </div>
             </header>

             <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
                {tacticalPoints.filter(p => p.type === 'INCIDENT').map(inc => (
                  <div 
                    key={inc.id} 
                    onClick={() => handlePointSelection(inc)}
                    className="p-4 rounded-2xl bg-background-dark/40 border border-white/5 hover:border-primary/50 transition-all cursor-pointer group shadow-lg hover:bg-background-dark/60"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                         <span className={`size-1.5 rounded-full ${inc.severity === 'CRITICAL' ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : 'bg-orange-500'}`}></span>
                         <span className="text-[10px] font-black text-white tracking-widest">{inc.id}</span>
                      </div>
                      <span className="text-[9px] font-mono text-slate-600 uppercase">{inc.time}</span>
                    </div>
                    <h4 className="text-xs font-black text-slate-200 uppercase tracking-tight mb-1 group-hover:text-white transition-colors">{inc.label}</h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase truncate">{inc.details}</p>
                    <div className="flex justify-between items-center border-t border-white/5 mt-3 pt-3">
                       <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${inc.severity === 'CRITICAL' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-orange-500/10 text-orange-500 border border-orange-500/20'}`}>SLA: {inc.status === 'NEW' ? '0:02' : 'ACTIVE'} 🚨</span>
                       <span className="text-[10px] font-bold text-slate-700 uppercase group-hover:text-primary transition-colors">Triage →</span>
                    </div>
                  </div>
                ))}
             </div>

             <footer className="p-6 border-t border-surface-dark-highlight bg-background-dark/30">
                <button className="w-full py-4 rounded-2xl bg-white/5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all border border-white/5">View Mission Audit Log</button>
             </footer>
          </div>
        ) : (
          /* INCIDENT FOCUS MODE */
          <div className="flex flex-col h-full animate-fade-in-right">
             <header className="p-6 border-b border-surface-dark-highlight bg-background-dark/50 flex justify-between items-start">
                <div>
                   <button onClick={() => setSelectedPointId(null)} className="flex items-center gap-1 text-[9px] font-black text-primary uppercase tracking-widest mb-4 hover:gap-2 transition-all group">
                      <span className="material-symbols-outlined text-[14px]">arrow_back</span> Reset GIS Overview
                   </button>
                   <h3 className="text-white font-black text-xl tracking-tight leading-none uppercase">{selectedPoint.label}</h3>
                   <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter mt-2 block">LAT: {selectedPoint.lat} / LNG: {selectedPoint.lng}</span>
                </div>
                <div className="flex flex-col items-end gap-2">
                   <div className={`size-10 rounded-xl flex items-center justify-center border-2 ${selectedPoint.severity === 'CRITICAL' ? 'bg-red-500/10 border-red-500 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 'bg-primary/10 border-primary text-primary'}`}>
                      <span className="material-symbols-outlined text-[20px]">{selectedPoint.type === 'UNIT' ? 'local_police' : 'crisis_alert'}</span>
                   </div>
                   <span className="text-[8px] font-black text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 tracking-widest uppercase">Validated</span>
                </div>
             </header>

             <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-8">
                <section className="space-y-4">
                   <div className="flex items-center justify-between">
                      <h4 className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Live Node Feedback</h4>
                      <span className="text-[9px] font-mono text-emerald-500 animate-pulse">RTSP: ON_DEMAND</span>
                   </div>
                   <div className="aspect-video bg-black rounded-[32px] border border-white/10 relative overflow-hidden group shadow-2xl">
                      <img src="https://images.unsplash.com/photo-1542281286-9e0a16bb7366?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700" alt="Confirm" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent"></div>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                         <div className="size-14 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary group-hover:scale-110 transition-all backdrop-blur-sm pointer-events-auto cursor-pointer">
                            <span className="material-symbols-outlined text-4xl fill">play_arrow</span>
                         </div>
                      </div>
                      <div className="absolute top-4 left-4 border border-white/20 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-[8px] font-mono text-white uppercase tracking-widest">FEED_CAM_07</div>
                   </div>
                </section>

                <section className="space-y-4">
                   <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Operational Intel</h4>
                   <div className="p-5 rounded-3xl bg-background-dark/50 border border-white/5 shadow-inner leading-relaxed">
                      <p className="text-xs text-slate-300 italic">"{selectedPoint.details}"</p>
                   </div>
                </section>

                <section className="space-y-4 pb-8">
                   <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Response Playbook</h4>
                   <div className="grid grid-cols-1 gap-3">
                      <button 
                        onClick={() => handleDispatch(selectedPoint.id)}
                        disabled={selectedPoint.playbookStep !== 0}
                        className={`flex items-center gap-4 p-4 rounded-3xl transition-all shadow-xl group border ${selectedPoint.playbookStep === 0 ? 'bg-primary border-primary/20 hover:scale-[1.02] active:scale-[0.98]' : 'bg-white/5 border-white/10 opacity-50 cursor-not-allowed'}`}
                      >
                         <div className="size-10 rounded-2xl bg-white/10 flex items-center justify-center group-hover:rotate-12 transition-transform">
                            <span className="material-symbols-outlined text-[20px]">{selectedPoint.isDispatching ? 'autorenew' : 'local_police'}</span>
                         </div>
                         <div className="text-left flex-1 min-w-0">
                            <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">
                               {selectedPoint.isDispatching ? 'Dispatching...' : selectedPoint.playbookStep && selectedPoint.playbookStep > 0 ? 'Unit On Route' : 'Initiate Dispatch'}
                            </p>
                         </div>
                      </button>
                   </div>
                </section>
             </div>

             <footer className="p-6 border-t border-surface-dark-highlight bg-background-dark/50 flex gap-3">
                <button className="flex-1 py-4 rounded-2xl bg-white/5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all border border-white/5 active:scale-95">Escalate</button>
                <button className="flex-1 py-4 rounded-2xl bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all">Resolve</button>
             </footer>
          </div>
        )}
      </aside>

      <style>{`
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in-right {
          animation: fadeInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .custom-tactical-marker {
          background: none !important;
          border: none !important;
        }
        .custom-tactical-marker:hover .hover-label {
          opacity: 1;
        }
        .leaflet-grab {
          cursor: crosshair !important;
        }
      `}</style>
    </div>
  );
};
