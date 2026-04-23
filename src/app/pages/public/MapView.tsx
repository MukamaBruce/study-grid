import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router';
import { MapPin, Navigation, Zap } from 'lucide-react';

const kigaliWalkways = [
  { id: 1, name: 'Kigali Arena Entrance', lat: 42, lng: 38, status: 'active', energy: 847, district: 'Remera' },
  { id: 2, name: 'Kiyovu Main Street', lat: 35, lng: 25, status: 'active', energy: 623, district: 'Kiyovu' },
  { id: 3, name: 'Convention Center Path', lat: 55, lng: 45, status: 'active', energy: 1234, district: 'Kimihurura' },
  { id: 4, name: 'Downtown Plaza', lat: 48, lng: 52, status: 'active', energy: 892, district: 'Downtown' },
  { id: 5, name: 'Nyarutarama Boulevard', lat: 62, lng: 68, status: 'active', energy: 734, district: 'Nyarutarama' },
  { id: 6, name: 'Kacyiru Gateway', lat: 68, lng: 35, status: 'maintenance', energy: 0, district: 'Kacyiru' },
  { id: 7, name: 'Nyamirambo Market Path', lat: 28, lng: 58, status: 'active', energy: 567, district: 'Nyamirambo' },
];

const statusColors = {
  active: { pin: 'bg-green-500', glow: 'shadow-green-500/50' },
  maintenance: { pin: 'bg-yellow-500', glow: 'shadow-yellow-500/50' },
  offline: { pin: 'bg-red-500', glow: 'shadow-red-500/50' },
};

export function MapView() {
  const [selectedWalkway, setSelectedWalkway] = useState<number | null>(null);
  const selected = kigaliWalkways.find(w => w.id === selectedWalkway);

  return (
    <div className="min-h-screen bg-[#0A0A0B]">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#0A0A0B]/95 backdrop-blur-lg border-b border-[#3B82F6]/20 px-6 py-4">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
            KIGALI WALKWAYS
          </h1>
          <p className="text-sm text-[#A1A1AA]">{kigaliWalkways.filter(w => w.status === 'active').length} active locations</p>
        </div>
      </div>

      <div className="p-6 max-w-md mx-auto space-y-6">
        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-2xl p-6 relative overflow-hidden"
          style={{ height: '400px' }}
        >
          {/* Simplified Kigali Map Background */}
          <div className="absolute inset-0 opacity-10">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Simplified road network */}
              <line x1="20" y1="30" x2="80" y2="30" stroke="#3B82F6" strokeWidth="0.5" />
              <line x1="20" y1="50" x2="80" y2="50" stroke="#3B82F6" strokeWidth="0.5" />
              <line x1="20" y1="70" x2="80" y2="70" stroke="#3B82F6" strokeWidth="0.5" />
              <line x1="30" y1="20" x2="30" y2="80" stroke="#3B82F6" strokeWidth="0.5" />
              <line x1="50" y1="20" x2="50" y2="80" stroke="#3B82F6" strokeWidth="0.5" />
              <line x1="70" y1="20" x2="70" y2="80" stroke="#3B82F6" strokeWidth="0.5" />
            </svg>
          </div>

          {/* User Location */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute w-4 h-4 bg-[#3B82F6] rounded-full shadow-lg shadow-[#3B82F6]/50"
            style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
          >
            <div className="absolute inset-0 bg-[#3B82F6] rounded-full animate-ping opacity-75" />
          </motion.div>

          {/* Walkway Pins */}
          {kigaliWalkways.map((walkway) => (
            <motion.button
              key={walkway.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: walkway.id * 0.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedWalkway(walkway.id)}
              className="absolute"
              style={{
                left: `${walkway.lng}%`,
                top: `${walkway.lat}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="relative">
                <motion.div
                  animate={selectedWalkway === walkway.id ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className={`
                    w-6 h-6 rounded-full
                    ${statusColors[walkway.status as keyof typeof statusColors].pin}
                    ${selectedWalkway === walkway.id ? 'shadow-lg' : 'shadow-md'}
                    ${statusColors[walkway.status as keyof typeof statusColors].glow}
                    border-2 border-white/20
                  `}
                />
                {walkway.status === 'active' && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full" />
                )}
              </div>
            </motion.button>
          ))}

          {/* Scale Indicator */}
          <div className="absolute bottom-4 right-4 bg-[#1A1A1C] border border-[#3B82F6]/20 rounded-lg px-3 py-2">
            <div className="flex items-center gap-2">
              <Navigation className="w-3 h-3 text-[#3B82F6]" />
              <span className="text-xs text-[#A1A1AA]">5 km</span>
            </div>
          </div>
        </motion.div>

        {/* Selected Walkway Info */}
        {selected ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                  {selected.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                  <MapPin className="w-4 h-4" />
                  <span>{selected.district}</span>
                </div>
              </div>
              <div className={`
                px-3 py-1 rounded-full text-xs
                ${selected.status === 'active' 
                  ? 'bg-green-500/20 text-green-500' 
                  : 'bg-yellow-500/20 text-yellow-500'
                }
              `}>
                {selected.status === 'active' ? 'Active' : 'Maintenance'}
              </div>
            </div>

            {selected.status === 'active' && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-[#3B82F6]" />
                  <span className="text-sm text-[#A1A1AA]">Current Output</span>
                </div>
                <div className="text-3xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                  {selected.energy}W
                </div>
              </div>
            )}

            <Link to={`/walkway/${selected.id}`}>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#3B82F6] hover:bg-[#3B82F6]/80 text-white py-3 rounded-lg transition-colors"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                View Details
              </motion.button>
            </Link>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6 text-center"
          >
            <MapPin className="w-8 h-8 text-[#A1A1AA] mx-auto mb-2" />
            <p className="text-sm text-[#A1A1AA]">Tap a pin to see walkway details</p>
          </motion.div>
        )}

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
        >
          <h3 className="text-sm text-[#A1A1AA] mb-4">Legend</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-green-500 rounded-full shadow-md shadow-green-500/50" />
              <span className="text-sm text-white">Active Walkway</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-yellow-500 rounded-full shadow-md shadow-yellow-500/50" />
              <span className="text-sm text-white">Under Maintenance</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-[#3B82F6] rounded-full shadow-md shadow-[#3B82F6]/50">
                <div className="absolute inset-0 bg-[#3B82F6] rounded-full animate-ping opacity-75" />
              </div>
              <span className="text-sm text-white">Your Location</span>
            </div>
          </div>
        </motion.div>

        {/* District List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
        >
          <h3 className="text-sm text-[#A1A1AA] mb-4">By District</h3>
          <div className="space-y-2">
            {Array.from(new Set(kigaliWalkways.map(w => w.district))).map(district => {
              const count = kigaliWalkways.filter(w => w.district === district).length;
              const activeCount = kigaliWalkways.filter(w => w.district === district && w.status === 'active').length;
              
              return (
                <div key={district} className="flex items-center justify-between p-3 bg-[#1A1A1C] rounded-lg">
                  <span className="text-white text-sm">{district}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#A1A1AA]">
                      {activeCount}/{count}
                    </span>
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}