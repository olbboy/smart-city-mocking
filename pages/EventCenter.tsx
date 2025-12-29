import React, { useState, useMemo } from 'react';

type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
type Status = 'NEW' | 'ASSIGNED' | 'RESOLVED';

interface Incident {
  id: string;
  title: string;
  severity: Severity;
  status: Status;
  time: string; // ISO string for sorting
  timeLabel: string; // Human readable
  location: string;
  zone: string;
}

const MOCK_INCIDENTS: Incident[] = [
  { id: '9204', title: 'Illegal Parking', severity: 'HIGH', status: 'NEW', time: '2023-10-27T14:02:15Z', timeLabel: '2m ago', location: 'Downtown', zone: 'Zone 4' },
  { id: '9203', title: 'Crowd Density', severity: 'MEDIUM', status: 'ASSIGNED', time: '2023-10-27T13:49:15Z', timeLabel: '15m ago', location: 'Central Station', zone: 'Zone 1' },
  { id: '9155', title: 'Littering Detected', severity: 'LOW', status: 'NEW', time: '2023-10-27T13:22:15Z', timeLabel: '42m ago', location: 'Park Ave North', zone: 'Zone 8' },
  { id: '9140', title: 'Unauthorized Access', severity: 'CRITICAL', status: 'NEW', time: '2023-10-27T12:02:15Z', timeLabel: '2h ago', location: 'Water Works', zone: 'Zone 2' },
  { id: '9122', title: 'Traffic Signal Fault', severity: 'MEDIUM', status: 'RESOLVED', time: '2023-10-27T11:02:15Z', timeLabel: '3h ago', location: 'Main & 5th', zone: 'Zone 4' },
];

export const EventCenter: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('9204');
  const [severityFilter, setSeverityFilter] = useState<Severity | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<Status | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<'NEWEST' | 'OLDEST'>('NEWEST');

  const filteredIncidents = useMemo(() => {
    return MOCK_INCIDENTS
      .filter(inc => (severityFilter === 'ALL' || inc.severity === severityFilter))
      .filter(inc => (statusFilter === 'ALL' || inc.status === statusFilter))
      .sort((a, b) => {
        const dateA = new Date(a.time).getTime();
        const dateB = new Date(b.time).getTime();
        return sortBy === 'NEWEST' ? dateB - dateA : dateA - dateB;
      });
  }, [severityFilter, statusFilter, sortBy]);

  const activeIncident = MOCK_INCIDENTS.find(i => i.id === activeId) || MOCK_INCIDENTS[0];

  const getSeverityColor = (sev: Severity) => {
    switch (sev) {
      case 'CRITICAL': return 'red';
      case 'HIGH': return 'orange';
      case 'MEDIUM': return 'yellow';
      case 'LOW': return 'blue';
    }
  };

  return (
    <div className="flex h-full bg-[#0d1319]">
      {/* List Column */}
      <div className="w-96 flex flex-col border-r border-surface-dark-highlight bg-surface-dark shrink-0">
        <div className="p-4 border-b border-surface-dark-highlight">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-white font-bold text-lg">Dispatch Queue</h3>
            <div className="flex gap-2">
              <button 
                onClick={() => { setSeverityFilter('ALL'); setStatusFilter('ALL'); setSortBy('NEWEST'); }}
                className="text-text-secondary hover:text-white p-1" 
                title="Reset Filters"
              >
                <span className="material-symbols-outlined text-lg">filter_alt_off</span>
              </button>
            </div>
          </div>
          
          {/* Filter Controls */}
          <div className="space-y-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Severity</label>
              <div className="flex flex-wrap gap-1.5">
                {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map(s => (
                  <button
                    key={s}
                    onClick={() => setSeverityFilter(s as any)}
                    className={`px-2 py-1 rounded text-[10px] font-bold transition-all border ${
                      severityFilter === s 
                      ? 'bg-primary border-primary text-white' 
                      : 'bg-surface-dark-highlight border-surface-dark-highlight text-text-secondary hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status & Order</label>
              <div className="flex gap-2">
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="flex-1 bg-background-dark border border-surface-dark-highlight rounded px-2 py-1 text-[11px] text-white focus:outline-none focus:border-primary"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="NEW">New</option>
                  <option value="ASSIGNED">Assigned</option>
                  <option value="RESOLVED">Resolved</option>
                </select>
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="flex-1 bg-background-dark border border-surface-dark-highlight rounded px-2 py-1 text-[11px] text-white focus:outline-none focus:border-primary"
                >
                  <option value="NEWEST">Newest First</option>
                  <option value="OLDEST">Oldest First</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 space-y-2 no-scrollbar">
          {filteredIncidents.length === 0 ? (
            <div className="p-8 text-center">
              <span className="material-symbols-outlined text-4xl text-surface-dark-highlight mb-2">search_off</span>
              <p className="text-text-secondary text-sm">No incidents match filters</p>
            </div>
          ) : (
            filteredIncidents.map(inc => (
              <div 
                key={inc.id}
                onClick={() => setActiveId(inc.id)}
                className={`p-3 rounded-lg cursor-pointer transition-all border shadow-sm ${
                  activeId === inc.id 
                  ? 'bg-[#151e29] border-primary/50 ring-1 ring-primary/30' 
                  : 'bg-transparent border-transparent hover:bg-surface-dark-highlight hover:border-surface-dark-highlight'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${activeId === inc.id ? 'text-white' : 'text-slate-400'}`}>#{inc.id}</span>
                    <span className={`size-2 rounded-full bg-${getSeverityColor(inc.severity)}-500`}></span>
                  </div>
                  <span className={`text-[10px] font-medium ${inc.severity === 'CRITICAL' && inc.status === 'NEW' ? 'text-red-500 animate-pulse' : 'text-text-secondary'}`}>
                    {inc.timeLabel}
                  </span>
                </div>
                <h4 className={`text-sm font-bold mb-1 ${activeId === inc.id ? 'text-white' : 'text-slate-300'}`}>{inc.title}</h4>
                <div className="flex items-center justify-between text-[10px] text-text-secondary mt-2">
                  <span>{inc.location}, {inc.zone}</span>
                  <div className="flex gap-1.5">
                    <span className={`px-1.5 py-0.5 rounded bg-${getSeverityColor(inc.severity)}-500/10 text-${getSeverityColor(inc.severity)}-500 border border-${getSeverityColor(inc.severity)}-500/20 font-bold uppercase`}>
                      {inc.severity}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-surface-dark-highlight text-slate-400 border border-white/5 font-medium uppercase">
                      {inc.status}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Detail View */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0d1319]">
        <div className="p-4 border-b border-surface-dark-highlight flex justify-between items-center bg-surface-dark">
          <div>
            <h2 className="text-lg font-bold text-white">Event #{activeIncident.id} 
              {activeIncident.severity === 'HIGH' || activeIncident.severity === 'CRITICAL' ? (
                <span className="text-red-500 text-sm ml-2 animate-pulse">SLA Breach Imminent</span>
              ) : null}
            </h2>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-lg shadow-lg shadow-blue-900/20 flex items-center gap-2 transition-transform active:scale-95">
              <span className="material-symbols-outlined text-[18px]">local_police</span>
              Dispatch Unit
            </button>
            <button className="px-4 py-2 bg-surface-dark-highlight hover:bg-[#324d67] text-white text-sm font-medium rounded-lg transition-colors">Mark Resolved</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Media */}
            <div className="flex flex-col gap-4">
              <div className="aspect-video bg-black rounded-xl overflow-hidden relative border border-surface-dark-highlight group shadow-2xl">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7kPceqmll8789L_Z1nsvwxQP-RIJPwzzRje8OfpMbBv7y9bNh-rM1v8KWA4QE0c-Z_IFRDugv7Q9mgLqtABzrhKYVahj_BJV3cx-llfIO3Zhfvlh1PHIZl6qhoM347Y5H45YhV3Iqpzv11R4GeMmQnvDogCaRK_Zlb3A0GXMdjLFH875cFAX5ACHOMG0W6keqQJkWPfJiCUgv-4rgleWriwkBg4UdRBFGgIgLyvJsPKysZQu6Ez19QfbQWct2_gn129u_T5-JALs" className="w-full h-full object-cover opacity-80" alt="Violation" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 cursor-pointer">
                  <span className="material-symbols-outlined text-white text-6xl drop-shadow-lg">play_circle</span>
                </div>
                <div className="absolute top-4 left-4 border-2 border-red-500 bg-red-500/20 px-2 py-1 rounded text-red-500 font-bold text-xs shadow-lg backdrop-blur-sm">VEHICLE: 98%</div>
                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur px-2 py-1 rounded text-white text-[10px] font-mono">CAM_04_SIDE_VIEW</div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="aspect-video bg-surface-dark rounded border border-surface-dark-highlight cursor-pointer hover:border-primary transition-colors flex items-center justify-center group overflow-hidden">
                    <div className="w-full h-full bg-slate-800 animate-pulse group-hover:bg-slate-700 transition-colors"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-6">
              <div className="bg-surface-dark p-5 rounded-xl border border-surface-dark-highlight shadow-sm">
                <h3 className="text-sm font-bold text-text-secondary uppercase mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">info</span> Details
                </h3>
                <div className="grid grid-cols-2 gap-y-4">
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Type</p>
                    <p className="text-white font-medium text-sm">{activeIncident.title}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Severity</p>
                    <p className={`font-bold text-sm text-${getSeverityColor(activeIncident.severity)}-500`}>{activeIncident.severity}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Time Logged</p>
                    <p className="text-white font-medium text-sm">14:02:15 PM</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Status</p>
                    <p className="text-white font-medium text-sm">{activeIncident.status}</p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-dark p-5 rounded-xl border border-surface-dark-highlight shadow-sm">
                <h3 className="text-sm font-bold text-text-secondary uppercase mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">location_on</span> Location
                </h3>
                <div className="h-40 bg-[#0b1219] rounded-lg overflow-hidden relative mb-3 border border-white/5">
                  <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuAk7GFDdtx6dEOz8xwHNyq6Fxtzx9mkSgeIN1usQC5vS88EL883oHX-Oppjra7dCFHVzF44Voo0ZlWg3ykqZ3jsGC2ZEsTILzlzZGfYvhcIFKTiwJpSoie6q67qd-SEPUGB9niAb6GN0LFeBe8AuVpSy4ONJEjtM2IlbeNa-Fel3a1cgGHM_9-aXcZC7dwB8091XtEGmheXcPKUQCkAFb-WxC4Z_nlyFuoHBYA90ZzRi4EPFZ7UtJKByz-P1zr9xdv9fWUvmlYHknk')] bg-cover opacity-30"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-red-500">
                    <span className="material-symbols-outlined text-4xl drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">location_on</span>
                  </div>
                </div>
                <p className="text-sm text-white">{activeIncident.location} {activeIncident.zone}, Intersection of 5th & Main St.</p>
              </div>

              <div className="bg-surface-dark p-5 rounded-xl border border-surface-dark-highlight flex-1 shadow-sm">
                <h3 className="text-sm font-bold text-text-secondary uppercase mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">notes</span> Notes & Activity
                </h3>
                <div className="space-y-3 mb-4 max-h-48 overflow-y-auto pr-2 no-scrollbar">
                  <div className="bg-[#151e29] p-3 rounded text-sm text-slate-300 border-l-2 border-primary">
                    <span className="font-bold text-white block text-[10px] mb-1 opacity-60">SYSTEM | 14:03:01</span>
                    Automated dispatch request sent to nearest patrol unit (Unit 402).
                  </div>
                  <div className="bg-[#151e29] p-3 rounded text-sm text-slate-300 border-l-2 border-slate-600">
                    <span className="font-bold text-white block text-[10px] mb-1 opacity-60">ADMIN | 14:04:12</span>
                    Verified via live stream. Heavy obstruction on emergency lane.
                  </div>
                </div>
                <div className="flex gap-2">
                  <input type="text" placeholder="Add a note or update..." className="flex-1 bg-[#151e29] border border-surface-dark-highlight rounded p-2 text-xs text-white focus:border-primary outline-none transition-colors" />
                  <button className="bg-surface-dark-highlight p-2 rounded text-white hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-lg">send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
