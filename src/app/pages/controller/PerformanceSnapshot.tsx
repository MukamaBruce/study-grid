import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Zap, Target, Calendar } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useId } from 'react';

const dailyData = [
  { time: '00:00', today: 145, yesterday: 128 },
  { time: '04:00', today: 89, yesterday: 76 },
  { time: '08:00', today: 456, yesterday: 423 },
  { time: '12:00', today: 687, yesterday: 645 },
  { time: '16:00', today: 892, yesterday: 754 },
  { time: '20:00', today: 734, yesterday: 698 },
  { time: '23:59', today: 456, yesterday: 432 },
];

const weeklyData = [
  { day: 'Mon', energy: 8947 },
  { day: 'Tue', energy: 9234 },
  { day: 'Wed', energy: 8765 },
  { day: 'Thu', energy: 9567 },
  { day: 'Fri', energy: 10234 },
  { day: 'Sat', energy: 11456 },
  { day: 'Sun', energy: 10987 },
];

export function PerformanceSnapshot() {
  const todayTotal = 3459;
  const yesterdayTotal = 3156;
  const difference = todayTotal - yesterdayTotal;
  const percentChange = ((difference / yesterdayTotal) * 100).toFixed(1);
  const efficiencyScore = 94.7;
  
  const weeklyTotal = weeklyData.reduce((sum, d) => sum + d.energy, 0);
  const weeklyAvg = (weeklyTotal / 7).toFixed(0);

  const gradientId = useId();

  return (
    <div className="min-h-screen bg-[#0A0A0B] pb-24">
      {/* Header */}
      <div className="bg-[#121214] border-b border-[#3B82F6]/20 px-6 py-6 sticky top-0 z-20">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 
            className="text-xl text-white mb-2"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            PERFORMANCE SNAPSHOT
          </h1>
          
          <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
            <Calendar className="w-3 h-3" />
            <span>Last updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </motion.div>
      </div>

      <div className="p-6 space-y-6">
        {/* Today vs Yesterday */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 
            className="text-sm text-white uppercase tracking-wider mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Daily Comparison
          </h2>

          <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6">
            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Today */}
              <div>
                <div className="text-xs text-[#A1A1AA] mb-2 uppercase tracking-wider">Today</div>
                <div 
                  className="text-3xl text-white mb-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {todayTotal.toLocaleString()}
                </div>
                <div className="text-xs text-[#A1A1AA]">kWh generated</div>
              </div>

              {/* Yesterday */}
              <div>
                <div className="text-xs text-[#A1A1AA] mb-2 uppercase tracking-wider">Yesterday</div>
                <div 
                  className="text-3xl text-[#A1A1AA] mb-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {yesterdayTotal.toLocaleString()}
                </div>
                <div className="text-xs text-[#A1A1AA]">kWh generated</div>
              </div>
            </div>

            {/* Change Indicator */}
            <div className={`
              flex items-center gap-2 px-4 py-3 rounded-lg
              ${difference > 0 ? 'bg-green-500/10 border border-green-500/30' : 'bg-red-500/10 border border-red-500/30'}
            `}>
              {difference > 0 ? (
                <TrendingUp className="w-5 h-5 text-green-500" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-500" />
              )}
              <div className="flex-1">
                <div 
                  className={`text-lg ${difference > 0 ? 'text-green-500' : 'text-red-500'}`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {difference > 0 ? '+' : ''}{difference} kWh
                </div>
                <div className="text-xs text-[#A1A1AA]">
                  {percentChange}% {difference > 0 ? 'increase' : 'decrease'} from yesterday
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Hourly Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 
            className="text-sm text-white uppercase tracking-wider mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            24-Hour Trend
          </h2>

          <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={dailyData}>
                <defs>
                  <linearGradient id={`${gradientId}-today`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id={`${gradientId}-yesterday`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A1A1AA" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#A1A1AA" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#3B82F6" opacity={0.1} />
                <XAxis 
                  dataKey="time" 
                  stroke="#A1A1AA" 
                  tick={{ fill: '#A1A1AA', fontSize: 10 }}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#A1A1AA" 
                  tick={{ fill: '#A1A1AA', fontSize: 10 }}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#121214', 
                    border: '1px solid rgba(59, 130, 246, 0.2)',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="yesterday" 
                  stroke="#A1A1AA" 
                  strokeWidth={2}
                  fill={`url(#${gradientId}-yesterday)`}
                />
                <Area 
                  type="monotone" 
                  dataKey="today" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  fill={`url(#${gradientId}-today)`}
                />
              </AreaChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 mt-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#3B82F6] rounded-full" />
                <span className="text-[#A1A1AA]">Today</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#A1A1AA] rounded-full" />
                <span className="text-[#A1A1AA]">Yesterday</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Weekly Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 
            className="text-sm text-white uppercase tracking-wider mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Weekly Overview
          </h2>

          <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4">
            <div className="grid grid-cols-7 gap-2 mb-6">
              {weeklyData.map((day, index) => {
                const isToday = index === 6; // Sunday is today
                const maxEnergy = Math.max(...weeklyData.map(d => d.energy));
                const heightPercentage = (day.energy / maxEnergy) * 100;

                return (
                  <div key={day.day} className="flex flex-col items-center gap-2">
                    <div className="w-full flex items-end justify-center h-32">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${heightPercentage}%` }}
                        transition={{ delay: 0.4 + index * 0.1, type: 'spring' }}
                        className={`
                          w-full rounded-t-lg relative
                          ${isToday ? 'bg-[#3B82F6]' : 'bg-[#3B82F6]/40'}
                        `}
                      />
                    </div>
                    <div className={`text-xs ${isToday ? 'text-[#3B82F6]' : 'text-[#A1A1AA]'}`}>
                      {day.day}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#3B82F6]/20">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#A1A1AA] mb-1">Weekly Total</div>
                  <div 
                    className="text-xl text-white"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {weeklyTotal.toLocaleString()} kWh
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#A1A1AA] mb-1">Daily Average</div>
                  <div 
                    className="text-xl text-white"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {weeklyAvg} kWh
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Efficiency Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 
            className="text-sm text-white uppercase tracking-wider mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            System Efficiency
          </h2>

          <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#3B82F6] to-[#D4AF37] rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs text-[#A1A1AA] mb-1">Efficiency Score</div>
                  <div 
                    className="text-3xl text-white"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {efficiencyScore}%
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative h-3 bg-[#1A1A1C] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${efficiencyScore}%` }}
                transition={{ delay: 0.5, duration: 1, type: 'spring' }}
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#3B82F6] to-[#D4AF37] rounded-full"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              <div className="text-center">
                <div 
                  className="text-lg text-white mb-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  98.2%
                </div>
                <div className="text-xs text-[#A1A1AA]">Uptime</div>
              </div>
              <div className="text-center">
                <div 
                  className="text-lg text-white mb-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  92.8%
                </div>
                <div className="text-xs text-[#A1A1AA]">Output</div>
              </div>
              <div className="text-center">
                <div 
                  className="text-lg text-white mb-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  93.5%
                </div>
                <div className="text-xs text-[#A1A1AA]">Response</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
