import { createBrowserRouter } from 'react-router';
import { UnifiedLayout } from './UnifiedLayout';
import { Home } from './pages/Home';
import { WalkwayDetail } from './pages/WalkwayDetail';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';
import { WalkwayInteraction } from './pages/public/WalkwayInteraction';
import { EnergyImpact } from './pages/public/EnergyImpact';
import { MapView } from './pages/public/MapView';
import { Profile } from './pages/public/Profile';
import { AreaDashboard } from './pages/controller/AreaDashboard';
import { WalkwayControl } from './pages/controller/WalkwayControl';
import { LiveActivity } from './pages/controller/LiveActivity';
import { AlertsActions } from './pages/controller/AlertsActions';
import { PerformanceSnapshot } from './pages/controller/PerformanceSnapshot';
import { ZoneMap } from './pages/controller/ZoneMap';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: UnifiedLayout,
    children: [
      // Unified home route
      { index: true, Component: Home },
      
      // Admin routes
      { path: 'walkways', Component: WalkwayDetail },
      { path: 'analytics', Component: Analytics },
      { path: 'settings', Component: Settings },
      
      // Public routes
      { path: 'map', Component: MapView },
      { path: 'impact', Component: EnergyImpact },
      { path: 'profile', Component: Profile },
      { path: 'walkway/:id', Component: WalkwayInteraction },
      
      // Area Controller routes
      { path: 'controller', Component: AreaDashboard },
      { path: 'controller/map', Component: ZoneMap },
      { path: 'controller/walkway/:id', Component: WalkwayControl },
      { path: 'controller/activity', Component: LiveActivity },
      { path: 'controller/alerts', Component: AlertsActions },
      { path: 'controller/performance', Component: PerformanceSnapshot },
    ],
  },
]);