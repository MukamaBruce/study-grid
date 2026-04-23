import { Link, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { LayoutDashboard, MapPin, BarChart3, Settings, Zap } from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/walkways', icon: MapPin, label: 'Walkways' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 h-screen bg-[#121214] border-r border-[#3B82F6]/20 flex flex-col relative z-20">
      {/* Logo */}
      <div className="p-6 border-b border-[#3B82F6]/20">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Zap className="w-8 h-8 text-[#3B82F6]" />
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Zap className="w-8 h-8 text-[#D4AF37] opacity-30" />
            </motion.div>
          </div>
          <div>
            <h1 className="text-xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              NEXUS GRID
            </h1>
            <p className="text-xs text-[#A1A1AA]">Energy Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                whileHover={{ x: 4 }}
                className={`
                  relative flex items-center gap-3 px-4 py-3 rounded-lg
                  transition-all duration-300
                  ${isActive 
                    ? 'bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/50' 
                    : 'text-[#A1A1AA] hover:bg-[#1A1A1C] hover:text-white'
                  }
                `}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-[#3B82F6]/10 rounded-lg border-l-2 border-[#D4AF37]"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <Icon className="w-5 h-5 relative z-10" />
                <span className="relative z-10" style={{ fontFamily: 'var(--font-body)' }}>
                  {item.label}
                </span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-[#3B82F6]/20">
        <div className="px-4 py-3 bg-[#1A1A1C] rounded-lg border border-[#3B82F6]/20">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <p className="text-xs text-[#A1A1AA]">System Status</p>
          </div>
          <p className="text-sm text-white">All Systems Operational</p>
        </div>
      </div>
    </div>
  );
}