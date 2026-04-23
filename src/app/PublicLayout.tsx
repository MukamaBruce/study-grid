import { Outlet, Link, useLocation } from 'react-router';
import { Home, MapPin, TrendingUp, User } from 'lucide-react';
import { motion } from 'motion/react';

const navItems = [
  { path: '/public', icon: Home, label: 'Home' },
  { path: '/public/map', icon: MapPin, label: 'Map' },
  { path: '/public/impact', icon: TrendingUp, label: 'Impact' },
  { path: '/public/profile', icon: User, label: 'Profile' },
];

export function PublicLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#0A0A0B] flex flex-col">
      {/* Geometric Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(30deg, transparent 45%, #3B82F6 45%, #3B82F6 55%, transparent 55%),
            linear-gradient(-30deg, transparent 45%, #3B82F6 45%, #3B82F6 55%, transparent 55%)
          `,
          backgroundSize: '40px 70px',
        }} />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#121214] border-t border-[#3B82F6]/20 px-4 py-3 z-50">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {navItems.map((item) => {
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
                    layoutId="activeTab"
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#3B82F6] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
