import { Link, useLocation } from 'react-router';
import { Home, Activity, AlertTriangle, TrendingUp, Radio } from 'lucide-react';
import { motion } from 'motion/react';

const navItems = [
  { path: '/controller', icon: Home, label: 'Dashboard' },
  { path: '/controller/activity', icon: Activity, label: 'Activity' },
  { path: '/controller/alerts', icon: AlertTriangle, label: 'Alerts' },
  { path: '/controller/performance', icon: TrendingUp, label: 'Stats' },
];

export function ControllerNav() {
  const location = useLocation();

  return (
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
                {item.path === '/controller/alerts' && isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-[#121214] flex items-center justify-center"
                  >
                    <span className="text-[10px] text-white font-bold">5</span>
                  </motion.div>
                )}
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
                  layoutId="activeControllerTab"
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#3B82F6] rounded-full"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
