import { Outlet, Link, useLocation, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, MapPin, TrendingUp, User, Bell } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { NotificationPanel } from './components/NotificationPanel';
import { GeometricBackground } from './components/GeometricBackground';
import { RoleSwitcher } from './components/RoleSwitcher';
import { RoleToast } from './components/RoleToast';
import { ControllerNav } from './components/ControllerNav';
import { useRole } from './contexts/RoleContext';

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

const publicNavItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/map', icon: MapPin, label: 'Map' },
  { path: '/impact', icon: TrendingUp, label: 'Impact' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export function UnifiedLayout() {
  const { role } = useRole();
  const [notificationPanelOpen, setNotificationPanelOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [contentKey, setContentKey] = useState(0);

  // Handle role switching with smooth transitions and route preservation
  useEffect(() => {
    setContentKey(prev => prev + 1);
    
    // Navigate to appropriate route when switching roles
    if (role === 'controller') {
      // Navigate to controller dashboard
      if (!location.pathname.includes('/controller')) {
        navigate('/controller', { replace: true });
      }
    } else if (role === 'public') {
      // Map admin/controller routes to public equivalents
      if (location.pathname === '/' || location.pathname === '/dashboard' || location.pathname.includes('/controller')) {
        navigate('/', { replace: true });
      } else if (location.pathname.includes('/walkways')) {
        navigate('/map', { replace: true });
      } else if (location.pathname.includes('/analytics')) {
        navigate('/impact', { replace: true });
      } else if (location.pathname.includes('/settings')) {
        navigate('/profile', { replace: true });
      }
    } else if (role === 'admin') {
      // Map public/controller routes to admin equivalents
      if (location.pathname.includes('/controller')) {
        navigate('/', { replace: true });
      } else if (location.pathname.includes('/map')) {
        navigate('/walkways', { replace: true });
      } else if (location.pathname.includes('/impact')) {
        navigate('/analytics', { replace: true });
      } else if (location.pathname.includes('/profile')) {
        navigate('/settings', { replace: true });
      } else if (location.pathname.includes('/walkway/')) {
        navigate('/walkways', { replace: true });
      }
    }
  }, [role]);

  return (
    <div className="flex h-screen bg-[#0A0A0B] overflow-hidden relative" style={{ fontFamily: 'var(--font-body)' }}>
      <GeometricBackground />
      
      {/* Admin Sidebar - Only visible in admin mode */}
      <AnimatePresence>
        {role === 'admin' && (
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <Sidebar />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Top Bar - Unified for both roles */}
        <div className="h-16 bg-[#121214] border-b border-[#3B82F6]/20 px-6 flex items-center justify-between relative z-20">
          {/* Left Section */}
          <div className="flex items-center gap-6">
            {/* Logo/Title */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-[#3B82F6] to-[#D4AF37] rounded-lg" />
              <span 
                className="text-lg text-white"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                NEXUS GRID
              </span>
            </motion.div>

            {/* Role Switcher */}
            <RoleSwitcher />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Live Status & Stats - Admin only */}
            <AnimatePresence>
              {role === 'admin' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-6"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm text-[#A1A1AA]">Live</span>
                  </div>
                  
                  <div className="h-8 w-px bg-[#3B82F6]/20" />
                  
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#A1A1AA]">Total Output:</span>
                    <span className="text-sm text-[#3B82F6]" style={{ fontFamily: 'var(--font-mono)' }}>
                      12,847 kWh
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Notifications - Admin only */}
            {role === 'admin' && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setNotificationPanelOpen(true)}
                className="relative p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors"
              >
                <Bell className="w-5 h-5 text-[#A1A1AA]" />
                {mockNotifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                    {mockNotifications.length}
                  </span>
                )}
              </motion.button>
            )}

            {/* User Info */}
            <div className="flex items-center gap-3 pl-4 border-l border-[#3B82F6]/20">
              <div className="text-right">
                <p className="text-sm text-white" style={{ fontFamily: 'var(--font-body)' }}>
                  {role === 'admin' ? 'Admin User' : role === 'controller' ? 'Area Controller' : 'Public User'}
                </p>
                <p className="text-xs text-[#A1A1AA]">
                  {role === 'admin' ? 'Administrator' : role === 'controller' ? 'Field Operator' : 'Citizen'}
                </p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-[#3B82F6] to-[#D4AF37] rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content with Transition */}
        <main className={`flex-1 overflow-y-auto ${(role === 'public' || role === 'controller') ? 'pb-20' : ''}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={contentKey}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Public Bottom Navigation - Only visible in public mode */}
        <AnimatePresence>
          {role === 'public' && (
            <motion.nav
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 bg-[#121214] border-t border-[#3B82F6]/20 px-4 py-3 z-50"
            >
              <div className="flex items-center justify-around max-w-md mx-auto">
                {publicNavItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="relative flex flex-col items-center gap-1 group"
                    >
                      <motion.div
                        whileTap={{ scale: 0.9 }}
                        className={`
                          p-2 rounded-lg transition-colors
                          ${isActive 
                            ? 'bg-[#3B82F6]/20 text-[#3B82F6]' 
                            : 'text-[#A1A1AA] group-hover:text-white'
                          }
                        `}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      
                      <span 
                        className={`
                          text-xs transition-colors
                          ${isActive ? 'text-[#3B82F6]' : 'text-[#A1A1AA]'}
                        `}
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {item.label}
                      </span>

                      {isActive && (
                        <motion.div
                          layoutId="activePublicTab"
                          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#3B82F6] rounded-full"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Controller Bottom Navigation - Only visible in controller mode */}
        <AnimatePresence>
          {role === 'controller' && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <ControllerNav />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Notification Panel - Admin only */}
      {role === 'admin' && (
        <NotificationPanel
          isOpen={notificationPanelOpen}
          onClose={() => setNotificationPanelOpen(false)}
          notifications={mockNotifications}
        />
      )}

      {/* Role Switch Toast */}
      <RoleToast />
    </div>
  );
}