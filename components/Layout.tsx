import React from 'react';
import { Navigation } from './Navigation';
import { GeminiAssistant } from './GeminiAssistant';
import { Route } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeRoute: Route;
  onNavigate: (route: Route) => void;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeRoute, onNavigate, onLogout }) => {
  return (
    <div className="flex h-screen w-full bg-background-dark text-white overflow-hidden">
      <Navigation activeRoute={activeRoute} onNavigate={onNavigate} onLogout={onLogout} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {children}
        <GeminiAssistant />
      </div>
    </div>
  );
};
