import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { Zap, MapPin, TrendingUp, Users, ChevronRight } from 'lucide-react';

const nearbyWalkways = [
  { id: 1, name: 'Kigali Arena Entrance', distance: '0.2 km', status: 'active', activity: 'high', energy: 847 },
  { id: 2, name: 'Kiyovu Main Street', distance: '0.5 km', status: 'active', activity: 'medium', energy: 623 },
  { id: 3, name: 'Convention Center Path', distance: '0.8 km', status: 'active', activity: 'high', energy: 1234 },
];

const activityColors = {
  high: { bg: 'bg-green-500', text: 'text-green-500', label: 'High Traffic' },
  medium: { bg: 'bg-[#3B82F6]', text: 'text-[#3B82F6]', label: 'Medium Traffic' },
  low: { bg: 'bg-yellow-500', text: 'text-yellow-500', label: 'Low Traffic' },
};

export function PublicDashboard() {
  const [energyToday, setEnergyToday] = useState(0);
  const targetEnergy = 12.4;

  // Animate counter on mount
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = targetEnergy / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= targetEnergy) {
        setEnergyToday(targetEnergy);
        clearInterval(timer);
      } else {
        setEnergyToday(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen p-6 space-y-6 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-4"
      >
        <h1 
          className="text-2xl text-white mb-1" 
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          NEXUS GRID
        </h1>
        <p className="text-sm text-[#A1A1AA]">Your Energy Impact</p>
      </motion.div>

      {/* Main Energy Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative bg-gradient-to-br from-[#1A1A1C] to-[#121214] border border-[#3B82F6]/30 rounded-2xl p-8 overflow-hidden"
      >
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-[#3B82F6]/5 blur-2xl" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-[#3B82F6]" />
            <span className="text-sm text-[#A1A1AA]" style={{ fontFamily: 'var(--font-body)' }}>
              Energy Generated Today
            </span>
          </div>

          <div className="mb-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-6xl text-white mb-1"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {energyToday.toFixed(1)}
            </motion.div>
            <div className="text-lg text-[#3B82F6]" style={{ fontFamily: 'var(--font-body)' }}>
              kWh from your steps
            </div>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[#A1A1AA]">Live tracking</span>
            </div>
            <div className="text-green-500">↑ 18% vs yesterday</div>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs text-[#A1A1AA]">This Week</span>
          </div>
          <div className="text-2xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
            67.8
          </div>
          <div className="text-xs text-[#A1A1AA]">kWh total</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-[#3B82F6]" />
            <span className="text-xs text-[#A1A1AA]">City Rank</span>
          </div>
          <div className="text-2xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
            #247
          </div>
          <div className="text-xs text-[#A1A1AA]">of 12,453</div>
        </motion.div>
      </div>

      {/* Nearby Walkways */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg text-white" style={{ fontFamily: 'var(--font-heading)' }}>
            NEARBY WALKWAYS
          </h2>
          <Link 
            to="/map"
            className="text-sm text-[#3B82F6] hover:text-[#3B82F6]/80 transition-colors"
          >
            View Map
          </Link>
        </div>

        <div className="space-y-3">
          {nearbyWalkways.map((walkway, index) => (
            <motion.div
              key={walkway.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Link to={`/walkway/${walkway.id}`}>
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4 hover:border-[#3B82F6]/40 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-white mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                        {walkway.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                        <MapPin className="w-3 h-3" />
                        <span>{walkway.distance} away</span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#A1A1AA]" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${activityColors[walkway.activity as keyof typeof activityColors].bg}`} />
                      <span className={`text-xs ${activityColors[walkway.activity as keyof typeof activityColors].text}`}>
                        {activityColors[walkway.activity as keyof typeof activityColors].label}
                      </span>
                    </div>
                    <div className="text-sm text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                      {walkway.energy}W
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Energy Equivalent Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-[#3B82F6]/10 to-[#D4AF37]/10 border border-[#3B82F6]/20 rounded-xl p-6"
      >
        <h3 className="text-sm text-[#A1A1AA] mb-3">Your Impact Equivalent</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-white">💡 LED Bulbs</span>
            <span className="text-[#3B82F6]" style={{ fontFamily: 'var(--font-mono)' }}>
              62 hours
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white">📱 Phone Charges</span>
            <span className="text-[#3B82F6]" style={{ fontFamily: 'var(--font-mono)' }}>
              186 times
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white">🌍 CO₂ Offset</span>
            <span className="text-green-500" style={{ fontFamily: 'var(--font-mono)' }}>
              8.7 kg
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}