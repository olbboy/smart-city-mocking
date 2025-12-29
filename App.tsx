
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Analytics } from './pages/Analytics';
import { CommandCenter } from './pages/CommandCenter';
import { EventCenter } from './pages/EventCenter';
import { LiveWall } from './pages/LiveWall';
import { ParkingViolations } from './pages/ParkingViolations';
import { QualitySLA } from './pages/QualitySLA';
import { Trajectory } from './pages/Trajectory';
import { WorkOrders } from './pages/WorkOrders';
import { AccessVisitor } from './pages/AccessVisitor';
import { Assets } from './pages/Assets';
import { Zones } from './pages/Zones';
import { Algorithms } from './pages/Algorithms';
import { Channels } from './pages/Channels';
import { Integrations } from './pages/Integrations';
import { Users } from './pages/Users';
import { Deployment } from './pages/Deployment';
import { Onboarding } from './pages/Onboarding';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';
import { Route } from './types';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeRoute, setActiveRoute] = useState<Route>(Route.COMMAND_CENTER);

  const renderContent = () => {
    switch (activeRoute) {
      case Route.ANALYTICS:
        return <Analytics />;
      case Route.COMMAND_CENTER:
        return <CommandCenter />;
      case Route.EVENT_CENTER:
        return <EventCenter />;
      case Route.LIVE_CAMERAS:
        return <LiveWall />;
      case Route.PARKING_VIOLATIONS:
        return <ParkingViolations />;
      case Route.QUALITY_SLA:
        return <QualitySLA />;
      case Route.TRAJECTORY:
        return <Trajectory />;
      case Route.DISPATCH_WORK_ORDERS:
        return <WorkOrders />;
      case Route.ACCESS_VISITOR:
        return <AccessVisitor />;
      case Route.ASSETS:
        return <Assets />;
      case Route.ZONES:
        return <Zones />;
      case Route.ALGORITHMS:
        return <Algorithms />;
      case Route.CHANNELS:
        return <Channels />;
      case Route.INTEGRATIONS:
        return <Integrations />;
      case Route.USERS:
        return <Users />;
      case Route.DEPLOYMENT:
        return <Deployment />;
      case Route.ONBOARDING:
        return <Onboarding />;
      case Route.SETTINGS:
        return <Settings />;
      default:
        return (
          <div className="flex items-center justify-center h-full flex-col gap-4">
            <span className="material-symbols-outlined text-6xl text-surface-dark-highlight animate-pulse">settings_input_component</span>
            <h2 className="text-2xl font-bold text-white uppercase tracking-tighter">{activeRoute.replace(/_/g, ' ')}</h2>
            <p className="text-slate-500">Configuring module for your city node...</p>
            <div className="h-1 w-48 bg-surface-dark rounded-full overflow-hidden mt-2">
                <div className="h-full bg-primary animate-[loading_2s_infinite]"></div>
            </div>
          </div>
        );
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <Layout 
      activeRoute={activeRoute} 
      onNavigate={setActiveRoute}
      onLogout={() => setIsLoggedIn(false)}
    >
      {renderContent()}
    </Layout>
  );
}
