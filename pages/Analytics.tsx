import React, { useState } from 'react';
import { generateDashboardInsights } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Mon', events: 140 },
  { name: 'Tue', events: 230 },
  { name: 'Wed', events: 428 },
  { name: 'Thu', events: 200 },
  { name: 'Fri', events: 278 },
  { name: 'Sat', events: 189 },
  { name: 'Sun', events: 239 },
];

export const Analytics: React.FC = () => {
  const [insights, setInsights] = useState<{title: string, description: string}[] | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleGenerateInsights = async () => {
    setIsAnalyzing(true);
    // Mock metric data pass
    const metrics = {
        totalIncidents: 1248,
        avgResponse: "14m 30s",
        criticalAlerts: 12,
        resolutionRate: "94%",
        weeklyTrend: "Up 12% on Wednesday"
    };
    const result = await generateDashboardInsights(metrics);
    setInsights(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b border-surface-dark-highlight bg-background-dark/95 backdrop-blur z-10 sticky top-0">
        <div className="flex flex-col gap-1">
          <h2 className="text-white text-3xl font-bold tracking-tight">Analytics & Reports</h2>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <p className="text-text-secondary text-sm">Last updated: Just now</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleGenerateInsights}
            disabled={isAnalyzing}
            className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-surface-dark-highlight hover:bg-[#324d67] text-white text-sm font-bold transition-colors border border-[#324d67] disabled:opacity-50"
          >
            {isAnalyzing ? (
                <span className="material-symbols-outlined text-[20px] animate-spin">sync</span>
            ) : (
                <span className="material-symbols-outlined text-[20px] text-purple-400">auto_awesome</span>
            )}
            <span className="hidden sm:inline">AI Analysis</span>
          </button>
          <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-primary hover:bg-blue-600 text-white text-sm font-bold transition-colors shadow-lg shadow-blue-900/20">
            <span className="material-symbols-outlined text-[20px]">download</span>
            <span>Export Data</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 pb-20 scroll-smooth">
        <div className="max-w-[1600px] mx-auto flex flex-col gap-6">
          
          {/* KPI Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-surface-dark rounded-xl p-5 border border-surface-dark-highlight flex flex-col gap-1 relative overflow-hidden group hover:border-surface-dark-highlight/80 transition-colors">
              <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-primary">analytics</span>
              </div>
              <p className="text-text-secondary text-sm font-medium">Total Incidents</p>
              <div className="flex items-baseline gap-2 mt-1">
                <h3 className="text-white text-3xl font-bold">1,248</h3>
                <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center">
                  <span className="material-symbols-outlined text-[14px] mr-0.5">arrow_upward</span>12%
                </span>
              </div>
              <p className="text-text-secondary text-xs mt-2">Vs. previous period</p>
            </div>

            <div className="bg-surface-dark rounded-xl p-5 border border-surface-dark-highlight flex flex-col gap-1 relative overflow-hidden group hover:border-surface-dark-highlight/80 transition-colors">
              <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-orange-500">timer</span>
              </div>
              <p className="text-text-secondary text-sm font-medium">Avg Response Time</p>
              <div className="flex items-baseline gap-2 mt-1">
                <h3 className="text-white text-3xl font-bold">14m 30s</h3>
                <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center">
                  <span className="material-symbols-outlined text-[14px] mr-0.5">arrow_downward</span>5%
                </span>
              </div>
              <p className="text-text-secondary text-xs mt-2">Target: &lt;15m</p>
            </div>

            <div className="bg-surface-dark rounded-xl p-5 border border-surface-dark-highlight flex flex-col gap-1 relative overflow-hidden group hover:border-surface-dark-highlight/80 transition-colors">
              <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-red-500">notification_important</span>
              </div>
              <p className="text-text-secondary text-sm font-medium">Critical Alerts</p>
              <div className="flex items-baseline gap-2 mt-1">
                <h3 className="text-white text-3xl font-bold">12</h3>
                <span className="text-text-secondary text-xs font-bold bg-surface-dark-highlight px-1.5 py-0.5 rounded flex items-center">0%</span>
              </div>
              <p className="text-text-secondary text-xs mt-2">Needs attention</p>
            </div>

            <div className="bg-surface-dark rounded-xl p-5 border border-surface-dark-highlight flex flex-col gap-1 relative overflow-hidden group hover:border-surface-dark-highlight/80 transition-colors">
              <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-blue-500">task_alt</span>
              </div>
              <p className="text-text-secondary text-sm font-medium">Resolution Rate</p>
              <div className="flex items-baseline gap-2 mt-1">
                <h3 className="text-white text-3xl font-bold">94%</h3>
                <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center">
                  <span className="material-symbols-outlined text-[14px] mr-0.5">arrow_upward</span>2%
                </span>
              </div>
              <p className="text-text-secondary text-xs mt-2">Within SLA</p>
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Chart */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="bg-surface-dark rounded-xl border border-surface-dark-highlight p-6 flex flex-col h-[400px]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-white text-lg font-bold">Daily Event Volume</h3>
                    <p className="text-text-secondary text-sm">Last 7 Days vs Previous Week</p>
                  </div>
                </div>
                <div className="flex-1 w-full min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#137fec" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#137fec" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#233648" vertical={false} />
                            <XAxis dataKey="name" stroke="#92adc9" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#92adc9" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#192633', borderColor: '#233648', borderRadius: '8px', color: '#fff' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Area type="monotone" dataKey="events" stroke="#137fec" strokeWidth={3} fillOpacity={1} fill="url(#colorEvents)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* AI Insights & Breakdown */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="bg-surface-dark rounded-xl border border-surface-dark-highlight p-6 flex-1">
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-purple-400">auto_awesome</span>
                  <h3 className="text-white text-lg font-bold">AI Insights</h3>
                </div>
                
                <div className="flex flex-col gap-4">
                    {/* Default Insights */}
                    {!insights && (
                        <>
                            <div className="p-4 rounded-lg bg-surface-dark-highlight/50 border border-surface-dark-highlight hover:border-purple-500/50 transition-colors group">
                                <div className="flex items-start gap-3">
                                <div className="min-w-[8px] h-[8px] mt-1.5 rounded-full bg-red-500"></div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-white text-sm font-semibold leading-snug">Unusual traffic spike detected</p>
                                    <p className="text-text-secondary text-xs">Sector 4 shows +45% congestion compared to historical average.</p>
                                </div>
                                </div>
                                <div className="mt-3 pl-5 flex gap-2">
                                <button className="text-xs font-bold text-white bg-primary hover:bg-blue-600 px-3 py-1.5 rounded transition-colors">Investigate</button>
                                </div>
                            </div>
                            <div className="p-4 rounded-lg bg-surface-dark-highlight/50 border border-surface-dark-highlight hover:border-purple-500/50 transition-colors group">
                                <div className="flex items-start gap-3">
                                <div className="min-w-[8px] h-[8px] mt-1.5 rounded-full bg-orange-400"></div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-white text-sm font-semibold leading-snug">Noise complaints rising</p>
                                    <p className="text-text-secondary text-xs">Residential Zone B reports 15% increase in noise events post-10PM.</p>
                                </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* Gemini Generated Insights */}
                    {insights && insights.map((insight, idx) => (
                        <div key={idx} className="p-4 rounded-lg bg-purple-900/10 border border-purple-500/30 hover:border-purple-500/50 transition-colors animate-fade-in">
                            <div className="flex items-start gap-3">
                            <div className="min-w-[8px] h-[8px] mt-1.5 rounded-full bg-purple-400"></div>
                            <div className="flex flex-col gap-1">
                                <p className="text-white text-sm font-semibold leading-snug">{insight.title}</p>
                                <p className="text-text-secondary text-xs">{insight.description}</p>
                            </div>
                            </div>
                        </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
