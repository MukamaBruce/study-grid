import { StatCard } from '../components/StatCard';
import { CircularGauge } from '../components/CircularGauge';
import { TileComponent } from '../components/TileComponent';
import { Zap, Footprints, Activity, TrendingUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'motion/react';
import { useState } from 'react';

// Mock Data
const energyData = [
  { time: '00:00', energy: 450, traffic: 120 },
  { time: '04:00', energy: 280, traffic: 45 },
  { time: '08:00', energy: 890, traffic: 420 },
  { time: '12:00', energy: 1240, traffic: 680 },
  { time: '16:00', energy: 1120, traffic: 590 },
  { time: '20:00', energy: 980, traffic: 480 },
  { time: '23:59', energy: 720, traffic: 280 },
];

const walkwayDistribution = [
  { name: 'Main Plaza', value: 3200, color: '#3B82F6', id: 'main-plaza' },
  { name: 'North Corridor', value: 2800, color: '#10B981', id: 'north-corridor' },
  { name: 'South Wing', value: 2400, color: '#D4AF37', id: 'south-wing' },
  { name: 'East Entrance', value: 2200, color: '#8B5CF6', id: 'east-entrance' },
  { name: 'West Exit', value: 2100, color: '#EC4899', id: 'west-exit' },
];

const performanceData = [
  { walkway: 'Main', efficiency: 95, output: 3200, id: 'perf-main' },
  { walkway: 'North', efficiency: 88, output: 2800, id: 'perf-north' },
  { walkway: 'South', efficiency: 92, output: 2400, id: 'perf-south' },
  { walkway: 'East', efficiency: 85, output: 2200, id: 'perf-east' },
  { walkway: 'West', efficiency: 90, output: 2100, id: 'perf-west' },
];

export function DashboardHub() {
  const [selectedTile, setSelectedTile] = useState<string | null>(null);

  // Generate mock tiles for mini-map (5x8 grid)
  const tiles = Array.from({ length: 40 }, (_, i) => ({
    id: `T${i + 1}`,
    status: ['excellent', 'good', 'warning', 'critical', 'offline'][Math.floor(Math.random() * 5)] as any,
    output: Math.floor(Math.random() * 100) + 50,
  }));

  return (
    <div className="p-8 space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6">
        <StatCard
          title="Energy Output (Today)"
          value="12,847"
          unit="kWh"
          icon={Zap}
          trend={{ value: 12.5, isPositive: true }}
          variant="default"
        />
        <StatCard
          title="Foot Traffic"
          value="47,582"
          unit="steps"
          icon={Footprints}
          trend={{ value: 8.3, isPositive: true }}
          variant="success"
        />
        <StatCard
          title="Tile Health"
          value="96.2"
          unit="%"
          icon={Activity}
          trend={{ value: 2.1, isPositive: false }}
          variant="warning"
        />
        <StatCard
          title="Peak Power"
          value="1,847"
          unit="W"
          icon={TrendingUp}
          trend={{ value: 15.7, isPositive: true }}
          variant="default"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Energy Chart - Spans 2 columns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-2 bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <h3 className="text-lg text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            ENERGY OUTPUT & TRAFFIC
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={energyData}>
              <defs>
                <linearGradient id="dashboardEnergyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="dashboardTrafficGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
              <XAxis dataKey="time" stroke="#A1A1AA" style={{ fontSize: '12px' }} />
              <YAxis stroke="#A1A1AA" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#121214', 
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '8px',
                  color: '#FFFFFF'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="energy" 
                stroke="#3B82F6" 
                strokeWidth={3}
                fill="url(#dashboardEnergyGradient)"
                name="Energy (kWh)"
                dot={{ fill: '#3B82F6', r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="traffic" 
                stroke="#10B981" 
                strokeWidth={3}
                fill="url(#dashboardTrafficGradient)"
                name="Traffic (people)"
                dot={{ fill: '#10B981', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Circular Gauges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <h3 className="text-lg text-white mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            SYSTEM HEALTH
          </h3>
          <div className="space-y-6">
            <CircularGauge value={96} max={100} label="Overall Health" unit="%" />
            <CircularGauge value={24} max={26} label="Active Walkways" unit="units" />
          </div>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Walkway Distribution Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <h3 className="text-lg text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            DISTRIBUTION
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={walkwayDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {walkwayDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#121214', 
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {walkwayDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[#A1A1AA]">{item.name}</span>
                </div>
                <span className="text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                  {item.value} kWh
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Performance Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <h3 className="text-lg text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            EFFICIENCY
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
              <XAxis dataKey="walkway" stroke="#A1A1AA" style={{ fontSize: '12px' }} />
              <YAxis stroke="#A1A1AA" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#121214', 
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="efficiency" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Mini Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <h3 className="text-lg text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            TILE MAP
          </h3>
          <div className="grid grid-cols-8 gap-1">
            {tiles.map((tile) => (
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
          {selectedTile && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-[#1A1A1C] border border-[#3B82F6]/20 rounded-lg"
            >
              <p className="text-xs text-[#A1A1AA]">Selected Tile</p>
              <p className="text-sm text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                {selectedTile}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}