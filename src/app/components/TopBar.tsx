import { Bell, User, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface TopBarProps {
  onNotificationClick?: () => void;
  notificationCount?: number;
}

export function TopBar({ onNotificationClick, notificationCount = 3 }: TopBarProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <div className="h-16 bg-[#121214] border-b border-[#3B82F6]/20 px-6 flex items-center justify-between relative z-20">
      {/* Global Stats */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-[#A1A1AA]" style={{ fontFamily: 'var(--font-body)' }}>
            Live
          </span>
        </div>
        
        <div className="h-8 w-px bg-[#3B82F6]/20" />
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#A1A1AA]">Total Output:</span>
          <motion.span 
            className="text-sm text-[#3B82F6]"
            style={{ fontFamily: 'var(--font-mono)' }}
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            12,847 kWh
          </motion.span>
        </div>
        
        <div className="h-8 w-px bg-[#3B82F6]/20" />
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#A1A1AA]">Active Walkways:</span>
          <span className="text-sm text-white" style={{ fontFamily: 'var(--font-mono)' }}>
            24/26
          </span>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <motion.div
          animate={{ width: searchFocused ? 300 : 200 }}
          className="relative"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A1AA]" />
          <input
            type="text"
            placeholder="Search walkways..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="w-full pl-10 pr-4 py-2 bg-[#1A1A1C] border border-[#3B82F6]/20 rounded-lg text-sm text-white placeholder-[#A1A1AA] focus:outline-none focus:border-[#3B82F6] transition-colors"
            style={{ fontFamily: 'var(--font-body)' }}
          />
        </motion.div>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNotificationClick}
          className="relative p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors"
        >
          <Bell className="w-5 h-5 text-[#A1A1AA]" />
          {notificationCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs text-white flex items-center justify-center"
            >
              {notificationCount}
            </motion.span>
          )}
        </motion.button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-[#3B82F6]/20">
          <div className="text-right">
            <p className="text-sm text-white" style={{ fontFamily: 'var(--font-body)' }}>
              Admin User
            </p>
            <p className="text-xs text-[#A1A1AA]">Administrator</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-[#3B82F6] to-[#D4AF37] rounded-lg flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}