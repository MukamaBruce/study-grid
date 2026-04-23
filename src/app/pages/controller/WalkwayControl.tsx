import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Zap, Activity, AlertTriangle, X, Wrench, Radio } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';

interface Tile {
  id: string;
  status: 'optimal' | 'warning' | 'critical';
  output: number;
  temperature: number;
}

// Generate realistic tile grid
const generateTiles = (count: number): Tile[] => {
  return Array.from({ length: count }, (_, i) => {
    const rand = Math.random();
    return {
      id: `T-${String(i + 1).padStart(3, '0')}`,
      status: rand > 0.95 ? 'warning' : rand > 0.98 ? 'critical' : 'optimal',
      output: 5.2 + Math.random() * 1.3,
      temperature: 32 + Math.random() * 8,
    };
  });
};

const walkwayData: Record<string, { name: string; tiles: Tile[] }> = {
  'WK-001': { name: 'Arena East Entrance', tiles: generateTiles(156) },
  'WK-002': { name: 'Arena West Plaza', tiles: generateTiles(124) },
  'WK-003': { name: 'Arena VIP Access', tiles: generateTiles(48) },
  'WK-004': { name: 'Presidential Boulevard', tiles: generateTiles(284) },
  'WK-005': { name: 'Embassy Row', tiles: generateTiles(156) },
  'WK-006': { name: 'Convention Center Link', tiles: generateTiles(198) },
  'WK-007': { name: 'Kigali Heights Plaza', tiles: generateTiles(142) },
};

export function WalkwayControl() {
  const { id } = useParams();
  const walkway = walkwayData[id || 'WK-001'];
  const [selectedTile, setSelectedTile] = useState<Tile | null>(null);
  const [actionInProgress, setActionInProgress] = useState(false);

  if (!walkway) {
    return <div className="p-6 text-white">Walkway not found</div>;
  }

  const stats = {
    optimal: walkway.tiles.filter(t => t.status === 'optimal').length,
    warning: walkway.tiles.filter(t => t.status === 'warning').length,
    critical: walkway.tiles.filter(t => t.status === 'critical').length,
    avgOutput: (walkway.tiles.reduce((sum, t) => sum + t.output, 0) / walkway.tiles.length).toFixed(2),
  };

  const handleAction = (action: string) => {
    setActionInProgress(true);
    setTimeout(() => {
      setActionInProgress(false);
      setSelectedTile(null);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] pb-24">
      {/* Header */}
      <div className="bg-[#121214] border-b border-[#3B82F6]/20 px-6 py-4 sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <Link to="/controller">
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </motion.button>
          </Link>
          
          <div className="flex-1">
            <h1 
              className="text-lg text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {walkway.name}
            </h1>
            <p className="text-xs text-[#A1A1AA]">{walkway.tiles.length} tiles • {id}</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-[#121214] border border-green-500/20 rounded-lg p-3">
            <div className="text-lg text-white mb-1" style={{ fontFamily: 'var(--font-mono)' }}>
              {stats.optimal}
            </div>
            <div className="text-xs text-green-500">Optimal</div>
          </div>
          
          <div className="bg-[#121214] border border-yellow-500/20 rounded-lg p-3">
            <div className="text-lg text-white mb-1" style={{ fontFamily: 'var(--font-mono)' }}>
              {stats.warning}
            </div>
            <div className="text-xs text-yellow-500">Warning</div>
          </div>
          
          <div className="bg-[#121214] border border-red-500/20 rounded-lg p-3">
            <div className="text-lg text-white mb-1" style={{ fontFamily: 'var(--font-mono)' }}>
              {stats.critical}
            </div>
            <div className="text-xs text-red-500">Critical</div>
          </div>
          
          <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-3">
            <div className="text-lg text-white mb-1" style={{ fontFamily: 'var(--font-mono)' }}>
              {stats.avgOutput}
            </div>
            <div className="text-xs text-[#3B82F6]">Avg kWh</div>
          </div>
        </div>

        {/* Tile Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 
              className="text-sm text-white uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Tile Grid
            </h2>
            <span className="text-xs text-[#A1A1AA]">Tap tile for controls</span>
          </div>

          <div 
            className="grid gap-2"
            style={{ 
              gridTemplateColumns: 'repeat(auto-fill, minmax(32px, 1fr))',
            }}
          >
            {walkway.tiles.map((tile) => {
              const statusColor = 
                tile.status === 'optimal' ? 'bg-green-500' : 
                tile.status === 'warning' ? 'bg-yellow-500' : 
                'bg-red-500';

              return (
                <motion.button
                  key={tile.id}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedTile(tile)}
                  className={`
                    aspect-square rounded-md ${statusColor} relative overflow-hidden
                    ${tile.status === 'optimal' ? 'opacity-80' : 'opacity-100'}
                  `}
                  animate={{
                    opacity: tile.status === 'optimal' ? [0.7, 0.9, 0.7] : 1,
                  }}
                  transition={{
                    duration: tile.status === 'optimal' ? 2 : 0,
                    repeat: tile.status === 'optimal' ? Infinity : 0,
                  }}
                >
                  {tile.status !== 'optimal' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <AlertTriangle className="w-3 h-3 text-white" />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tile Control Panel */}
      <AnimatePresence>
        {selectedTile && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTile(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Panel */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-[#121214] border-t border-[#3B82F6]/40 rounded-t-2xl z-50 max-h-[70vh] overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h3 
                      className="text-xl text-white mb-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {selectedTile.id}
                    </h3>
                    <div className={`
                      inline-flex items-center gap-2 px-2 py-1 rounded text-xs
                      ${selectedTile.status === 'optimal' ? 'bg-green-500/20 text-green-500' : ''}
                      ${selectedTile.status === 'warning' ? 'bg-yellow-500/20 text-yellow-500' : ''}
                      ${selectedTile.status === 'critical' ? 'bg-red-500/20 text-red-500' : ''}
                    `}>
                      <Activity className="w-3 h-3" />
                      {selectedTile.status.toUpperCase()}
                    </div>
                  </div>
                  
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedTile(null)}
                    className="p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-[#A1A1AA]" />
                  </motion.button>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#1A1A1C] border border-[#3B82F6]/20 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-[#3B82F6]" />
                      <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Energy Output</span>
                    </div>
                    <div 
                      className="text-2xl text-white"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {selectedTile.output.toFixed(2)}
                    </div>
                    <div className="text-xs text-[#A1A1AA]">kWh</div>
                  </div>

                  <div className="bg-[#1A1A1C] border border-[#3B82F6]/20 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-[#D4AF37]" />
                      <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Temperature</span>
                    </div>
                    <div 
                      className="text-2xl text-white"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {selectedTile.temperature.toFixed(1)}
                    </div>
                    <div className="text-xs text-[#A1A1AA]">°C</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <h4 
                    className="text-sm text-white uppercase tracking-wider"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Quick Actions
                  </h4>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAction('maintenance')}
                    disabled={actionInProgress}
                    className="w-full bg-[#3B82F6]/10 border border-[#3B82F6]/30 hover:border-[#3B82F6]/50 rounded-xl p-4 transition-colors disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#3B82F6]/20 rounded-lg flex items-center justify-center">
                        <Wrench className="w-5 h-5 text-[#3B82F6]" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-white text-sm mb-1">Mark for Maintenance</div>
                        <div className="text-xs text-[#A1A1AA]">Schedule inspection & repair</div>
                      </div>
                    </div>
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAction('diagnostics')}
                    disabled={actionInProgress}
                    className="w-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 hover:border-[#D4AF37]/50 rounded-xl p-4 transition-colors disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center">
                        <Radio className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="text-white text-sm mb-1">Run Diagnostics</div>
                        <div className="text-xs text-[#A1A1AA]">Check system performance</div>
                      </div>
                    </div>
                  </motion.button>
                </div>

                {/* Action Feedback */}
                <AnimatePresence>
                  {actionInProgress && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-green-500/10 border border-green-500/30 rounded-xl p-4"
                    >
                      <div className="flex items-center gap-3">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-green-500 border-t-transparent rounded-full"
                        />
                        <span className="text-sm text-green-500">Processing action...</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
