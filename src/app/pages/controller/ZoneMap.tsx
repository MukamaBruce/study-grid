import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Zap } from 'lucide-react';
import { Link } from 'react-router';
import { useRole } from '../../contexts/RoleContext';

const zones = {
  'Kigali Arena Zone': {
    walkways: [
      { id: 'WK-001', name: 'Arena East Entrance', x: 30, y: 40, status: 'active' },
      { id: 'WK-002', name: 'Arena West Plaza', x: 50, y: 50, status: 'active' },
      { id: 'WK-003', name: 'Arena VIP Access', x: 70, y: 35, status: 'warning' },
    ],
  },
};

type ZoneName = keyof typeof zones;

export function ZoneMap() {
  const { assignedZone } = useRole();
  const zoneName = (assignedZone || 'Kigali Arena Zone') as ZoneName;
  const zoneData = zones[zoneName];

  return (
    <div className="min-h-screen bg-[#0A0A0B] pb-24">
      {/* Header */}
      <div className="bg-[#121214] border-b border-[#3B82F6]/20 px-6 py-4 sticky top-0 z-20">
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
              {zoneName} Map
            </h1>
            <p className="text-xs text-[#A1A1AA]">Walkway locations</p>
          </div>
        </div>
      </div>

      {/* Map View */}
      <div className="p-6">
        <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl overflow-hidden">
          <div className="relative h-[70vh] bg-[#0A0A0B]">
            {/* Grid pattern */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `
                linear-gradient(30deg, transparent 45%, #3B82F6 45%, #3B82F6 47%, transparent 47%),
                linear-gradient(-30deg, transparent 45%, #3B82F6 45%, #3B82F6 47%, transparent 47%)
              `,
              backgroundSize: '20px 35px',
            }} />

            {/* Walkway markers */}
            {zoneData.walkways.map((walkway, index) => (
              <motion.div
                key={walkway.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="absolute"
                style={{
                  left: `${walkway.x}%`,
                  top: `${walkway.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <Link to={`/controller/walkway/${walkway.id}`}>
                  <motion.div
                    whileTap={{ scale: 0.9 }}
                    className="relative"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                      className="absolute inset-0 bg-[#3B82F6] rounded-full opacity-30 blur-lg"
                    />
                    
                    <div className="relative w-16 h-16 bg-gradient-to-br from-[#3B82F6] to-[#3B82F6]/60 rounded-full flex items-center justify-center shadow-lg shadow-[#3B82F6]/50 border-2 border-[#3B82F6]/40">
                      <Zap className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className={`
                      absolute -top-2 -right-2 w-6 h-6 rounded-full border-2 border-[#0A0A0B] flex items-center justify-center
                      ${walkway.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'}
                    `}>
                      <div className={`w-2 h-2 rounded-full ${walkway.status === 'active' ? 'bg-white' : 'bg-black'}`} />
                    </div>

                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <div className="bg-[#121214] border border-[#3B82F6]/40 rounded-lg px-3 py-2 text-center">
                        <div className="text-xs text-white mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                          {walkway.name}
                        </div>
                        <div className="text-[10px] text-[#A1A1AA]">{walkway.id}</div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Legend */}
          <div className="bg-[#121214] border-t border-[#3B82F6]/20 p-4">
            <div className="flex items-center justify-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-[#A1A1AA]">Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="text-[#A1A1AA]">Warning</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-[#A1A1AA]">Critical</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
