import { motion } from 'motion/react';
import { useState } from 'react';
import { Download, TrendingUp, Award } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from 'recharts';

const dailyData = [
  { hour: '00', energy: 450, traffic: 120, efficiency: 85 },
  { hour: '04', energy: 280, traffic: 45, efficiency: 82 },
  { hour: '08', energy: 890, traffic: 420, efficiency: 92 },
  { hour: '12', energy: 1240, traffic: 680, efficiency: 95 },
  { hour: '16', energy: 1120, traffic: 590, efficiency: 93 },
  { hour: '20', energy: 980, traffic: 480, efficiency: 91 },
];

const weeklyData = [
  { day: 'Mon', energy: 8400, traffic: 3200, efficiency: 92 },
  { day: 'Tue', energy: 9100, traffic: 3800, efficiency: 94 },
  { day: 'Wed', energy: 8900, traffic: 3600, efficiency: 91 },
  { day: 'Thu', energy: 9600, traffic: 4100, efficiency: 96 },
  { day: 'Fri', energy: 10200, traffic: 4500, efficiency: 97 },
  { day: 'Sat', energy: 7800, traffic: 2900, efficiency: 88 },
  { day: 'Sun', energy: 7200, traffic: 2600, efficiency: 85 },
];

const monthlyData = [
  { week: 'Week 1', energy: 54000, traffic: 22000, efficiency: 91 },
  { week: 'Week 2', energy: 58000, traffic: 24000, efficiency: 93 },
  { week: 'Week 3', energy: 61000, traffic: 26000, efficiency: 95 },
  { week: 'Week 4', energy: 59000, traffic: 25000, efficiency: 94 },
];

const walkwayComparison = [
  { name: 'Main Plaza', output: 12800, efficiency: 96, traffic: 18500 },
  { name: 'North Corridor', output: 11200, efficiency: 92, traffic: 15200 },
  { name: 'South Wing', output: 9600, efficiency: 89, traffic: 12800 },
  { name: 'East Entrance', output: 8800, efficiency: 87, traffic: 11400 },
  { name: 'West Exit', output: 8400, efficiency: 85, traffic: 10900 },
];

const topPerformers = [
  { name: 'Main Plaza', score: 98, badge: 'gold' },
  { name: 'North Corridor', score: 95, badge: 'silver' },
  { name: 'South Wing', score: 92, badge: 'bronze' },
];

const badgeColors = {
  gold: '#D4AF37',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
};

export function Analytics() {
  const [timeRange, setTimeRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [selectedWalkway, setSelectedWalkway] = useState<string>('global');

  const getData = () => {
    switch (timeRange) {
      case 'daily': return dailyData;
      case 'weekly': return weeklyData;
      case 'monthly': return monthlyData;
    }
  };

  const data = getData();

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            ANALYTICS & REPORTS
          </h1>
          <p className="text-[#A1A1AA]">Comprehensive performance insights and trends</p>
        </div>

        <div className="flex items-center gap-4">
          <select
            value={selectedWalkway}
            onChange={(e) => setSelectedWalkway(e.target.value)}
            className="px-4 py-2 bg-[#121214] border border-[#3B82F6]/20 rounded-lg text-white focus:outline-none focus:border-[#3B82F6]"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <option value="global">Global View</option>
            <option value="main">Main Plaza</option>
            <option value="north">North Corridor</option>
            <option value="south">South Wing</option>
            <option value="east">East Entrance</option>
            <option value="west">West Exit</option>
          </select>

          <button className="flex items-center gap-2 px-4 py-2 bg-[#3B82F6] hover:bg-[#3B82F6]/80 text-white rounded-lg transition-colors">
            <Download className="w-4 h-4" />
            Export PDF
          </button>

          <button className="flex items-center gap-2 px-4 py-2 bg-[#121214] border border-[#3B82F6]/20 hover:bg-[#1A1A1C] text-white rounded-lg transition-colors">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Time Range Tabs */}
      <div className="flex gap-2">
        {(['daily', 'weekly', 'monthly'] as const).map((range) => (
          <motion.button
            key={range}
            onClick={() => setTimeRange(range)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              px-6 py-3 rounded-lg capitalize transition-colors
              ${timeRange === range 
                ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/30' 
                : 'bg-[#121214] border border-[#3B82F6]/20 text-[#A1A1AA] hover:bg-[#1A1A1C]'
              }
            `}
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {range}
          </motion.button>
        ))}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Energy Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <h2 className="text-xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            ENERGY TRENDS
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="analyticsEnergyAreaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
              <XAxis 
                dataKey={timeRange === 'daily' ? 'hour' : timeRange === 'weekly' ? 'day' : 'week'} 
                stroke="#A1A1AA" 
                style={{ fontSize: '12px' }} 
              />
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
                dataKey="energy" 
                stroke="#3B82F6" 
                strokeWidth={3}
                fill="url(#analyticsEnergyAreaGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Efficiency Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <h2 className="text-xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            EFFICIENCY RATE
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
              <XAxis 
                dataKey={timeRange === 'daily' ? 'hour' : timeRange === 'weekly' ? 'day' : 'week'} 
                stroke="#A1A1AA" 
                style={{ fontSize: '12px' }} 
              />
              <YAxis stroke="#A1A1AA" style={{ fontSize: '12px' }} domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#121214', 
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="efficiency" 
                stroke="#10B981" 
                strokeWidth={3}
                dot={{ fill: '#10B981', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Traffic Correlation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <h2 className="text-xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            TRAFFIC CORRELATION
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
              <XAxis 
                dataKey={timeRange === 'daily' ? 'hour' : timeRange === 'weekly' ? 'day' : 'week'} 
                stroke="#A1A1AA" 
                style={{ fontSize: '12px' }} 
              />
              <YAxis stroke="#A1A1AA" style={{ fontSize: '12px' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#121214', 
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="traffic" fill="#D4AF37" radius={[8, 8, 0, 0]} name="Foot Traffic" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Walkway Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <h2 className="text-xl text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            WALKWAY COMPARISON
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={walkwayComparison} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
              <XAxis type="number" stroke="#A1A1AA" style={{ fontSize: '12px' }} />
              <YAxis dataKey="name" type="category" stroke="#A1A1AA" style={{ fontSize: '12px' }} width={100} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#121214', 
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="output" fill="#3B82F6" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Top Performers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <Award className="w-6 h-6 text-[#D4AF37]" />
          <h2 className="text-xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
            TOP PERFORMING WALKWAYS
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {topPerformers.map((performer, index) => (
            <motion.div
              key={performer.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="relative bg-gradient-to-br from-[#1A1A1C] to-[#121214] border-2 rounded-lg p-6 overflow-hidden"
              style={{ borderColor: badgeColors[performer.badge as keyof typeof badgeColors] }}
            >
              {/* Badge Icon */}
              <div 
                className="absolute top-4 right-4 w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                style={{ backgroundColor: `${badgeColors[performer.badge as keyof typeof badgeColors]}20` }}
              >
                <span style={{ color: badgeColors[performer.badge as keyof typeof badgeColors] }}>
                  {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                </span>
              </div>

              <div className="mb-4">
                <p className="text-xs text-[#A1A1AA] mb-1">Rank #{index + 1}</p>
                <h3 className="text-lg text-white" style={{ fontFamily: 'var(--font-body)' }}>
                  {performer.name}
                </h3>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#A1A1AA]">Performance Score</span>
                  <span 
                    className="text-2xl" 
                    style={{ 
                      fontFamily: 'var(--font-mono)',
                      color: badgeColors[performer.badge as keyof typeof badgeColors]
                    }}
                  >
                    {performer.score}
                  </span>
                </div>
                
                {/* Progress Bar */}
                <div className="h-2 bg-[#1A1A1C] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${performer.score}%` }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: badgeColors[performer.badge as keyof typeof badgeColors] }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-[#3B82F6]" />
            <p className="text-sm text-[#A1A1AA]">Avg. Energy Output</p>
          </div>
          <p className="text-3xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
            9,247 <span className="text-sm text-[#A1A1AA]">kWh</span>
          </p>
          <p className="text-xs text-green-500 mt-2">↑ 15.3% vs last period</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <p className="text-sm text-[#A1A1AA]">Peak Efficiency</p>
          </div>
          <p className="text-3xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
            97 <span className="text-sm text-[#A1A1AA]">%</span>
          </p>
          <p className="text-xs text-green-500 mt-2">↑ 2.1% improvement</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
            <p className="text-sm text-[#A1A1AA]">Total Traffic</p>
          </div>
          <p className="text-3xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
            47.5K
          </p>
          <p className="text-xs text-green-500 mt-2">↑ 8.7% increase</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            <p className="text-sm text-[#A1A1AA]">Active Walkways</p>
          </div>
          <p className="text-3xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
            24 <span className="text-sm text-[#A1A1AA]">/ 26</span>
          </p>
          <p className="text-xs text-yellow-500 mt-2">2 under maintenance</p>
        </motion.div>
      </div>
    </div>
  );
}