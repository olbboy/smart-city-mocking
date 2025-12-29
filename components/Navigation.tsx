import React from 'react';
import { Route, NavItem } from '../types';

interface NavigationProps {
  activeRoute: Route;
  onNavigate: (route: Route) => void;
  onLogout: () => void;
}

const NAV_ITEMS: NavItem[] = [
  // CORE
  { id: Route.COMMAND_CENTER, label: 'Command Center', icon: 'map', category: 'CORE' },
  { id: Route.EVENT_CENTER, label: 'Event Center', icon: 'notifications_active', category: 'CORE' },
  { id: Route.LIVE_CAMERAS, label: 'Live / Cameras', icon: 'videocam', category: 'CORE' },
  { id: Route.TRAJECTORY, label: 'Trajectory', icon: 'timeline', category: 'CORE' },
  { id: Route.ANALYTICS, label: 'Analytics / Reports', icon: 'analytics', category: 'CORE' },
  
  // APPS
  { id: Route.PARKING_VIOLATIONS, label: 'Parking & Violations', icon: 'local_parking', category: 'APPS' },
  { id: Route.DISPATCH_WORK_ORDERS, label: 'Dispatch & Work Orders', icon: 'assignment', category: 'APPS' },
  { id: Route.ACCESS_VISITOR, label: 'Access & Visitor', icon: 'badge', category: 'APPS' },

  // OPS / ADMIN
  { id: Route.ASSETS, label: 'Assets (Inventory)', icon: 'inventory_2', category: 'OPS/ADMIN' },
  { id: Route.ZONES, label: 'Zones & Context', icon: 'layers', category: 'OPS/ADMIN' },
  { id: Route.ALGORITHMS, label: 'Algorithms & Rules', icon: 'psychology', category: 'OPS/ADMIN' },
  { id: Route.CHANNELS, label: 'Alert Channels', icon: 'campaign', category: 'OPS/ADMIN' },
  { id: Route.INTEGRATIONS, label: 'Integrations', icon: 'hub', category: 'OPS/ADMIN' },
  { id: Route.USERS, label: 'Users & Roles', icon: 'manage_accounts', category: 'OPS/ADMIN' },
  { id: Route.QUALITY_SLA, label: 'Quality / SLA', icon: 'verified', category: 'OPS/ADMIN' },
  { id: Route.DEPLOYMENT, label: 'Deployment Nodes', icon: 'dns', category: 'OPS/ADMIN' },
  { id: Route.ONBOARDING, label: 'Onboarding Wizard', icon: 'rocket_launch', category: 'OPS/ADMIN' },
];

export const Navigation: React.FC<NavigationProps> = ({ activeRoute, onNavigate, onLogout }) => {
  const renderCategory = (category: string) => {
    return NAV_ITEMS.filter(item => item.category === category).map(item => (
      <button
        key={item.id}
        onClick={() => onNavigate(item.id)}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group relative
          ${activeRoute === item.id 
            ? 'bg-primary text-white shadow-lg shadow-blue-900/20' 
            : 'text-text-secondary hover:bg-surface-dark-highlight hover:text-white'}`}
      >
        <span className={`material-symbols-outlined text-[18px] ${activeRoute === item.id ? 'fill' : ''}`}>
          {item.icon}
        </span>
        <span className="whitespace-nowrap truncate">{item.label}</span>
      </button>
    ));
  };

  return (
    <aside className="w-64 bg-background-dark border-r border-surface-dark-highlight flex flex-col shrink-0 z-50">
      <div className="h-16 flex items-center gap-3 px-6 border-b border-surface-dark-highlight shrink-0">
        <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white shrink-0">
          <span className="material-symbols-outlined text-xl">grid_view</span>
        </div>
        <div className="flex flex-col">
            <span className="text-white font-bold text-lg leading-none tracking-tight">C-VISION</span>
            <span className="text-text-secondary text-[10px] font-medium tracking-widest uppercase">Smart City</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6 no-scrollbar">
        <div>
          <p className="px-3 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Core Domain</p>
          <div className="space-y-0.5">{renderCategory('CORE')}</div>
        </div>

        <div>
          <p className="px-3 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Apps</p>
          <div className="space-y-0.5">{renderCategory('APPS')}</div>
        </div>

        <div>
          <p className="px-3 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ops & Admin</p>
          <div className="space-y-0.5">{renderCategory('OPS/ADMIN')}</div>
        </div>
      </nav>

      <div className="p-4 border-t border-surface-dark-highlight bg-[#0b1219]">
        <div className="flex items-center gap-3">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC0tMW43yBFvUPNm_cnOUZ4a79uzzqVXk-Tc5_JSBJrSizPGX3W3aXH0Tl0e8hIxMWrH0ozJd6aYU9YKCvQBPnE3yk10a9wzzazRHNJbgR2Z55UoVdtTBtD--3EK3vtcLPt6JC0-sF2_duZj08XtRD68rsPAeiGxxvclArICVxzWAy3WpiDLH53_SppWScoWDISps_Zg58v3_MBa27h4zVLlg6M0_O3MrTllDVdP3JS7-tS3wNnOglqzEz1vftX1zEurh46Jc-_8A" className="size-9 rounded-full border border-surface-dark-highlight" alt="User" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">City Admin</p>
            <p className="text-[10px] text-text-secondary uppercase">Super User</p>
          </div>
          <button onClick={onLogout} className="text-text-secondary hover:text-white transition-colors">
            <span className="material-symbols-outlined text-[20px]">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
