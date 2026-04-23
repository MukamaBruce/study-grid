import { Outlet } from 'react-router';
import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { NotificationPanel } from './components/NotificationPanel';
import { GeometricBackground } from './components/GeometricBackground';

const mockNotifications = [
  {
    id: '1',
    type: 'warning' as const,
    title: 'Tile Performance Degradation',
    message: 'Tile T-45 showing reduced output',
    timestamp: '5 min ago',
    walkwayId: 'WK-001',
  },
  {
    id: '2',
    type: 'info' as const,
    title: 'Maintenance Scheduled',
    message: 'South Wing walkway maintenance tomorrow at 10 AM',
    timestamp: '1 hour ago',
    walkwayId: 'WK-003',
  },
  {
    id: '3',
    type: 'success' as const,
    title: 'Peak Performance Achieved',
    message: 'Main Plaza reached 98% efficiency',
    timestamp: '2 hours ago',
    walkwayId: 'WK-001',
  },
];

export function Layout() {
  const [notificationPanelOpen, setNotificationPanelOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0A0A0B] overflow-hidden relative" style={{ fontFamily: 'var(--font-body)' }}>
      <GeometricBackground />
      
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <TopBar 
          onNotificationClick={() => setNotificationPanelOpen(true)}
          notificationCount={mockNotifications.length}
        />
        
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      <NotificationPanel
        isOpen={notificationPanelOpen}
        onClose={() => setNotificationPanelOpen(false)}
        notifications={mockNotifications}
      />
    </div>
  );
}