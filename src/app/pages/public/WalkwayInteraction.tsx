import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, MapPin, Zap, Users, Clock } from 'lucide-react';

const walkwayData = {
  1: {
    name: 'Kigali Arena Entrance',
    location: 'Remera, Kigali',
    distance: '0.2 km',
    status: 'active',
    activity: 'high',
    currentOutput: 847,
    avgOutput: 720,
    activeUsers: 34,
    tiles: 24,
    peakHours: '7-9 AM, 5-7 PM',
  },
  2: {
    name: 'Kiyovu Main Street',
    location: 'Kiyovu, Kigali',
    distance: '0.5 km',
    status: 'active',
    activity: 'medium',
    currentOutput: 623,
    avgOutput: 580,
    activeUsers: 22,
    tiles: 20,
    peakHours: '8-10 AM, 4-6 PM',
  },
  3: {
    name: 'Convention Center Path',
    location: 'Kimihurura, Kigali',
    distance: '0.8 km',
    status: 'active',
    activity: 'high',
    currentOutput: 1234,
    avgOutput: 980,
    activeUsers: 48,
    tiles: 32,
    peakHours: '6-9 AM, 4-7 PM',
  },
};

export function WalkwayInteraction() {
  const navigate = useNavigate();
  const { id } = useParams();
  const walkway = walkwayData[id as keyof typeof walkwayData] || walkwayData[1];
  const [selectedView, setSelectedView] = useState<'live' | 'stats'>('live');

  // Generate simplified tile grid
  const tiles = Array.from({ length: walkway.tiles }, (_, i) => ({
    id: i + 1,
    active: Math.random() > 0.3,
    intensity: Math.floor(Math.random() * 100),
  }));

  return (
    <div className="min-h-screen bg-[#0A0A0B]">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#0A0A0B]/95 backdrop-blur-lg border-b border-[#3B82F6]/20 px-6 py-4">
        <div className="flex items-center gap-4 max-w-md mx-auto">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/public')}
            className="p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#A1A1AA]" />
          </motion.button>
          <div className="flex-1">
            <h1 className="text-lg text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              {walkway.name}
            </h1>
            <div className="flex items-center gap-1 text-xs text-[#A1A1AA]">
              <MapPin className="w-3 h-3" />
              <span>{walkway.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6 max-w-md mx-auto">
        {/* Live Energy Output */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-[#1A1A1C] to-[#121214] border border-[#3B82F6]/30 rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#3B82F6]/5 blur-2xl" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-[#A1A1AA]">Live Output</span>
              </div>
              <span className="text-xs text-green-500">+5.2% now</span>
            </div>

            <div className="text-5xl text-white mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
              {walkway.currentOutput}
            </div>
            <div className="text-lg text-[#3B82F6] mb-4">Watts</div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1A1A1C] rounded-lg p-3">
                <div className="text-xs text-[#A1A1AA] mb-1">Average</div>
                <div className="text-xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                  {walkway.avgOutput}W
                </div>
              </div>
              <div className="bg-[#1A1A1C] rounded-lg p-3">
                <div className="text-xs text-[#A1A1AA] mb-1">Peak Today</div>
                <div className="text-xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                  {Math.floor(walkway.currentOutput * 1.4)}W
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* View Toggle */}
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedView('live')}
            className={`
              flex-1 py-3 rounded-lg transition-all
              ${selectedView === 'live'
                ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/30'
                : 'bg-[#121214] border border-[#3B82F6]/20 text-[#A1A1AA]'
              }
            `}
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Live View
          </button>
          <button
            onClick={() => setSelectedView('stats')}
            className={`
              flex-1 py-3 rounded-lg transition-all
              ${selectedView === 'stats'
                ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/30'
                : 'bg-[#121214] border border-[#3B82F6]/20 text-[#A1A1AA]'
              }
            `}
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Statistics
          </button>
        </div>

        {selectedView === 'live' ? (
          <>
            {/* Tile Grid Visualization */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
            >
              <h3 className="text-sm text-[#A1A1AA] mb-4">Active Tiles</h3>
              <div className="grid grid-cols-8 gap-1 mb-4">
                {tiles.map((tile) => (
                  <motion.div
                    key={tile.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: tile.active ? 1 : 0.3,
                      scale: tile.active ? 1 : 0.9,
                    }}
                    transition={{ delay: tile.id * 0.01 }}
                    className={`
                      aspect-square rounded-sm
                      ${tile.active 
                        ? tile.intensity > 70 
                          ? 'bg-green-500' 
                          : tile.intensity > 40 
                            ? 'bg-[#3B82F6]' 
                            : 'bg-yellow-500'
                        : 'bg-[#1A1A1C]'
                      }
                    `}
                    style={{
                      boxShadow: tile.active ? `0 0 8px ${tile.intensity > 70 ? '#10B981' : '#3B82F6'}33` : 'none'
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-sm" />
                  <span className="text-[#A1A1AA]">High</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#3B82F6] rounded-sm" />
                  <span className="text-[#A1A1AA]">Medium</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-sm" />
                  <span className="text-[#A1A1AA]">Low</span>
                </div>
              </div>
            </motion.div>

            {/* Current Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
            >
              <h3 className="text-sm text-[#A1A1AA] mb-4">Right Now</h3>
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-[#3B82F6]" />
                <div>
                  <div className="text-2xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                    {walkway.activeUsers}
                  </div>
                  <div className="text-xs text-[#A1A1AA]">Active users walking</div>
                </div>
              </div>
            </motion.div>
          </>
        ) : (
          <>
            {/* Statistics View */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-sm text-[#A1A1AA]">Peak Hours</h3>
                </div>
                <div className="text-xl text-white" style={{ fontFamily: 'var(--font-body)' }}>
                  {walkway.peakHours}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4">
                  <div className="text-xs text-[#A1A1AA] mb-2">Total Tiles</div>
                  <div className="text-3xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                    {walkway.tiles}
                  </div>
                </div>
                <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4">
                  <div className="text-xs text-[#A1A1AA] mb-2">Distance</div>
                  <div className="text-3xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                    {walkway.distance}
                  </div>
                </div>
              </div>

              <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6">
                <h3 className="text-sm text-[#A1A1AA] mb-4">Daily Performance</h3>
                <div className="space-y-3">
                  {['Morning', 'Afternoon', 'Evening'].map((time, i) => (
                    <div key={time}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-[#A1A1AA]">{time}</span>
                        <span className="text-xs text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                          {Math.floor(walkway.avgOutput * (i === 1 ? 1.2 : i === 2 ? 1.1 : 0.9))}W
                        </span>
                      </div>
                      <div className="h-2 bg-[#1A1A1C] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(i === 1 ? 95 : i === 2 ? 85 : 75)}%` }}
                          transition={{ delay: i * 0.1, duration: 0.8 }}
                          className="h-full bg-gradient-to-r from-[#3B82F6] to-[#10B981] rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}

        {/* Action Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-[#3B82F6] to-[#10B981] text-white py-4 rounded-xl shadow-lg shadow-[#3B82F6]/30 hover:shadow-[#3B82F6]/50 transition-shadow"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Start Walking Here
        </motion.button>
      </div>
    </div>
  );
}
