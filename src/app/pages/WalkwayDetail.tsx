import { motion } from 'motion/react';
import { useState } from 'react';
import { TileComponent } from '../components/TileComponent';
import { ArrowLeft, MapPin, Calendar, Wrench } from 'lucide-react';
import { useNavigate } from 'react-router';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const mockTiles = Array.from({ length: 60 }, (_, i) => ({
  id: `T${i + 1}`,
  status: ['excellent', 'good', 'warning', 'critical'][Math.floor(Math.random() * 4)] as any,
  output: Math.floor(Math.random() * 100) + 50,
  lastMaintenance: '2026-04-01',
  installDate: '2025-09-15',
}));

const historicalData = [
  { date: 'Mon', output: 2800, efficiency: 92 },
  { date: 'Tue', output: 3100, efficiency: 94 },
  { date: 'Wed', output: 2900, efficiency: 91 },
  { date: 'Thu', output: 3200, efficiency: 95 },
  { date: 'Fri', output: 3400, efficiency: 96 },
  { date: 'Sat', output: 2600, efficiency: 88 },
  { date: 'Sun', output: 2400, efficiency: 85 },
];

const maintenanceLogs = [
  { date: '2026-04-05', type: 'Inspection', status: 'Completed', tiles: ['T12', 'T15', 'T23'] },
  { date: '2026-04-03', type: 'Repair', status: 'Completed', tiles: ['T45'] },
  { date: '2026-04-01', type: 'Cleaning', status: 'Completed', tiles: ['All'] },
  { date: '2026-03-28', type: 'Calibration', status: 'Completed', tiles: ['T8', 'T19'] },
];

export function WalkwayDetail() {
  const navigate = useNavigate();
  const [selectedTile, setSelectedTile] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  const selectedTileData = selectedTile 
    ? mockTiles.find(t => t.id === selectedTile)
    : null;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#A1A1AA]" />
          </button>
          <div>
            <h1 className="text-3xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              MAIN PLAZA WALKWAY
            </h1>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                <MapPin className="w-4 h-4" />
                <span>Sector A, Floor 1</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-green-500">Active</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-[#3B82F6] hover:bg-[#3B82F6]/80 text-white rounded-lg transition-colors">
            Schedule Maintenance
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-6">
        {/* Tile Map - Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-2 bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              TILE GRID
            </h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded" />
                <span className="text-[#A1A1AA]">Excellent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#3B82F6] rounded" />
                <span className="text-[#A1A1AA]">Good</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded" />
                <span className="text-[#A1A1AA]">Warning</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded" />
                <span className="text-[#A1A1AA]">Critical</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-2 mb-6">
            {mockTiles.map((tile) => (
              <TileComponent
                key={tile.id}
                id={tile.id}
                status={tile.status}
                output={tile.output}
                onClick={setSelectedTile}
                isSelected={selectedTile === tile.id}
              />
            ))}
          </div>

          {/* Walkway Stats */}
          <div className="grid grid-cols-4 gap-4 pt-6 border-t border-[#3B82F6]/20">
            <div className="p-4 bg-[#1A1A1C] rounded-lg">
              <p className="text-xs text-[#A1A1AA] mb-1">Daily Output</p>
              <p className="text-2xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                3,247 <span className="text-sm text-[#A1A1AA]">kWh</span>
              </p>
            </div>
            <div className="p-4 bg-[#1A1A1C] rounded-lg">
              <p className="text-xs text-[#A1A1AA] mb-1">Weekly Output</p>
              <p className="text-2xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                20,847 <span className="text-sm text-[#A1A1AA]">kWh</span>
              </p>
            </div>
            <div className="p-4 bg-[#1A1A1C] rounded-lg">
              <p className="text-xs text-[#A1A1AA] mb-1">Monthly Output</p>
              <p className="text-2xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                87,421 <span className="text-sm text-[#A1A1AA]">kWh</span>
              </p>
            </div>
            <div className="p-4 bg-[#1A1A1C] rounded-lg">
              <p className="text-xs text-[#A1A1AA] mb-1">Efficiency</p>
              <p className="text-2xl text-green-500" style={{ fontFamily: 'var(--font-mono)' }}>
                94.2 <span className="text-sm">%</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Selected Tile Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
          >
            <h3 className="text-lg text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              {selectedTile ? 'TILE DETAILS' : 'SELECT A TILE'}
            </h3>

            {selectedTileData ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-[#A1A1AA] mb-1">Tile ID</p>
                  <p className="text-xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                    {selectedTileData.id}
                  </p>
                </div>

                <div className="h-px bg-[#3B82F6]/20" />

                <div>
                  <p className="text-xs text-[#A1A1AA] mb-1">Status</p>
                  <p className="text-sm text-white capitalize">{selectedTileData.status}</p>
                </div>

                <div>
                  <p className="text-xs text-[#A1A1AA] mb-1">Current Output</p>
                  <p className="text-2xl text-[#3B82F6]" style={{ fontFamily: 'var(--font-mono)' }}>
                    {selectedTileData.output}W
                  </p>
                </div>

                <div className="h-px bg-[#3B82F6]/20" />

                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-[#A1A1AA]" />
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Last Maintenance</p>
                    <p className="text-white">{selectedTileData.lastMaintenance}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Wrench className="w-4 h-4 text-[#A1A1AA]" />
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Install Date</p>
                    <p className="text-white">{selectedTileData.installDate}</p>
                  </div>
                </div>

                <button className="w-full mt-4 py-2 px-4 bg-[#3B82F6] hover:bg-[#3B82F6]/80 text-white rounded-lg transition-colors text-sm">
                  Request Maintenance
                </button>
              </div>
            ) : (
              <p className="text-sm text-[#A1A1AA]">
                Click on a tile in the grid to view its details and maintenance history.
              </p>
            )}
          </motion.div>

          {/* Maintenance Logs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
          >
            <h3 className="text-lg text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              RECENT MAINTENANCE
            </h3>
            <div className="space-y-3">
              {maintenanceLogs.map((log, index) => (
                <div
                  key={index}
                  className="p-3 bg-[#1A1A1C] rounded-lg border border-[#3B82F6]/10"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-white">{log.type}</span>
                    <span className="text-xs text-green-500">{log.status}</span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] mb-1">{log.date}</p>
                  <p className="text-xs text-[#A1A1AA]">
                    Tiles: {log.tiles.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Historical Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
            HISTORICAL PERFORMANCE
          </h2>
          <div className="flex gap-2">
            {(['daily', 'weekly', 'monthly'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`
                  px-4 py-2 rounded-lg capitalize transition-colors text-sm
                  ${timeRange === range 
                    ? 'bg-[#3B82F6] text-white' 
                    : 'bg-[#1A1A1C] text-[#A1A1AA] hover:bg-[#2A2A2C]'
                  }
                `}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={historicalData}>
            <defs>
              <linearGradient id="walkwayOutputGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
            <XAxis dataKey="date" stroke="#A1A1AA" style={{ fontSize: '12px' }} />
            <YAxis stroke="#A1A1AA" style={{ fontSize: '12px' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#121214', 
                border: '1px solid rgba(59, 130, 246, 0.2)',
                borderRadius: '8px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="output" 
              stroke="#3B82F6" 
              strokeWidth={3}
              fill="url(#walkwayOutputGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}