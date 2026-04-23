import { motion } from 'motion/react';
import { Zap, Activity, Users, TrendingUp, MapPin, ChevronRight, AlertTriangle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { useRole } from '../../contexts/RoleContext';

const zones = {
  'Kigali Arena Zone': {
    walkways: [
      { id: 'WK-001', name: 'Arena East Entrance', tiles: 156, active: 154, output: 847.2 },
      { id: 'WK-002', name: 'Arena West Plaza', tiles: 124, active: 124, output: 692.8 },
      { id: 'WK-003', name: 'Arena VIP Access', tiles: 48, active: 46, output: 256.4 },
    ],
    coords: { lat: -1.9464, lng: 30.0935 },
  },
  'Kiyovu Sector': {
    walkways: [
      { id: 'WK-004', name: 'Presidential Boulevard', tiles: 284, active: 280, output: 1567.2 },
      { id: 'WK-005', name: 'Embassy Row', tiles: 156, active: 156, output: 872.4 },
    ],
    coords: { lat: -1.9650, lng: 30.0588 },
  },
  'Kimihurura District': {
    walkways: [
      { id: 'WK-006', name: 'Convention Center Link', tiles: 198, active: 195, output: 1089.6 },
      { id: 'WK-007', name: 'Kigali Heights Plaza', tiles: 142, active: 142, output: 794.2 },
    ],
    coords: { lat: -1.9537, lng: 30.0989 },
  },
};

type ZoneName = keyof typeof zones;

export function AreaDashboard() {
  const { assignedZone } = useRole();
  const zoneName = (assignedZone || 'Kigali Arena Zone') as ZoneName;
  const zoneData = zones[zoneName];
  
  const [energyOutput, setEnergyOutput] = useState(0);
  const [footTraffic, setFootTraffic] = useState(0);
  
  const totalOutput = zoneData.walkways.reduce((sum, w) => sum + w.output, 0);
  const totalTiles = zoneData.walkways.reduce((sum, w) => sum + w.tiles, 0);
  const activeTiles = zoneData.walkways.reduce((sum, w) => sum + w.active, 0);
  const activePercentage = ((activeTiles / totalTiles) * 100).toFixed(1);
  const healthScore = Number(activePercentage) > 95 ? 98 : Number(activePercentage) > 90 ? 94 : 87;
  
  const status = healthScore >= 95 ? 'optimal' : healthScore >= 85 ? 'moderate' : 'critical';
  
  // Animate counters
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = totalOutput / steps;
    const trafficIncrement = 2847 / steps;
    let currentStep = 0;
    
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setEnergyOutput(increment * currentStep);
        setFootTraffic(trafficIncrement * currentStep);
      } else {
        clearInterval(timer);
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [totalOutput]);

  return (
    <div className="min-h-screen bg-[#0A0A0B] pb-24">
      {/* Header */}
      <div className="bg-[#121214] border-b border-[#3B82F6]/20 px-6 py-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-2">
            <h1 
              className="text-xl text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {zoneName}
            </h1>
            
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`
                px-3 py-1 rounded-lg border text-xs uppercase tracking-wider
                ${status === 'optimal' ? 'bg-green-500/10 border-green-500/30 text-green-500' : ''}
                ${status === 'moderate' ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-500' : ''}
                ${status === 'critical' ? 'bg-red-500/10 border-red-500/30 text-red-500' : ''}
              `}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {status}
            </motion.div>
          </div>
          
          <p className="text-sm text-[#A1A1AA]">Area Controller Interface</p>
        </motion.div>
      </div>

      <div className="p-6 space-y-6">
        {/* Main Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Live Energy Output */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 to-transparent" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Live Output</span>
              </div>
              <div 
                className="text-3xl text-white mb-1"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {energyOutput.toFixed(1)}
              </div>
              <div className="text-xs text-[#A1A1AA]">kWh</div>
            </div>
          </motion.div>

          {/* Active Tiles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Active Tiles</span>
              </div>
              <div 
                className="text-3xl text-white mb-1"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {activePercentage}%
              </div>
              <div className="text-xs text-[#A1A1AA]">{activeTiles}/{totalTiles} tiles</div>
            </div>
          </motion.div>

          {/* Foot Traffic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-[#3B82F6]" />
              <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">Foot Traffic</span>
            </div>
            <div 
              className="text-3xl text-white mb-1"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {Math.round(footTraffic)}
            </div>
            <div className="text-xs text-[#A1A1AA]">people/hour</div>
          </motion.div>

          {/* Health Score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-xs text-[#A1A1AA] uppercase tracking-wider">System Health</span>
            </div>
            <div 
              className="text-3xl text-white mb-1"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {healthScore}
            </div>
            <div className="text-xs text-[#A1A1AA]">score</div>
          </motion.div>
        </div>

        {/* Mini Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl overflow-hidden"
        >
          <div className="p-4 border-b border-[#3B82F6]/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#3B82F6]" />
                <span 
                  className="text-sm text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  ZONE MAP
                </span>
              </div>
              <Link to="/controller/map">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="text-xs text-[#3B82F6] hover:text-[#3B82F6]/80 transition-colors"
                >
                  Expand
                </motion.button>
              </Link>
            </div>
          </div>
          
          <div className="relative h-48 bg-[#0A0A0B] overflow-hidden">
            {/* Simplified map representation */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `
                linear-gradient(30deg, transparent 45%, #3B82F6 45%, #3B82F6 47%, transparent 47%),
                linear-gradient(-30deg, transparent 45%, #3B82F6 45%, #3B82F6 47%, transparent 47%)
              `,
              backgroundSize: '20px 35px',
            }} />
            
            {/* Walkway markers */}
            <div className="absolute inset-0 p-6 flex items-center justify-center">
              {zoneData.walkways.map((walkway, index) => (
                <motion.div
                  key={walkway.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="absolute"
                  style={{
                    left: `${30 + index * 20}%`,
                    top: `${40 + (index % 2) * 20}%`,
                  }}
                >
                  <Link to={`/controller/walkway/${walkway.id}`}>
                    <motion.div
                      whileTap={{ scale: 0.9 }}
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                      className="relative"
                    >
                      <div className="w-12 h-12 bg-[#3B82F6] rounded-full flex items-center justify-center shadow-lg shadow-[#3B82F6]/50">
                        <Zap className="w-6 h-6 text-white" />
                      </div>
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0A0A0B]" />
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Walkways List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 
              className="text-base text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              ACTIVE WALKWAYS
            </h2>
            <span className="text-xs text-[#A1A1AA]">{zoneData.walkways.length} total</span>
          </div>

          <div className="space-y-3">
            {zoneData.walkways.map((walkway, index) => (
              <motion.div
                key={walkway.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Link to={`/controller/walkway/${walkway.id}`}>
                  <motion.div
                    whileTap={{ scale: 0.98 }}
                    className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4 hover:border-[#3B82F6]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 
                            className="text-white text-sm"
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            {walkway.name}
                          </h3>
                          {walkway.active === walkway.tiles ? (
                            <div className="w-2 h-2 bg-green-500 rounded-full" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4 text-xs text-[#A1A1AA]">
                          <span>{walkway.output.toFixed(1)} kWh</span>
                          <span>•</span>
                          <span>{walkway.active}/{walkway.tiles} tiles</span>
                        </div>
                      </div>
                      
                      <ChevronRight className="w-5 h-5 text-[#A1A1AA]" />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
