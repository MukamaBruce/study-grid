import { motion } from 'motion/react';
import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Award, Zap, Leaf } from 'lucide-react';

const weeklyData = [
  { day: 'Mon', energy: 8.4 },
  { day: 'Tue', energy: 11.2 },
  { day: 'Wed', energy: 9.8 },
  { day: 'Thu', energy: 13.5 },
  { day: 'Fri', energy: 12.4 },
  { day: 'Sat', energy: 10.1 },
  { day: 'Sun', energy: 9.2 },
];

const monthlyData = [
  { week: 'W1', energy: 54.2 },
  { week: 'W2', energy: 61.8 },
  { week: 'W3', energy: 67.8 },
  { week: 'W4', energy: 72.3 },
];

const achievements = [
  { title: 'First Step', icon: '🎯', unlocked: true, date: 'Mar 15, 2026' },
  { title: 'Week Warrior', icon: '⚡', unlocked: true, date: 'Mar 22, 2026' },
  { title: 'Energy Pioneer', icon: '🏆', unlocked: true, date: 'Apr 1, 2026' },
  { title: 'City Champion', icon: '👑', unlocked: false, requirement: '100 kWh total' },
];

export function EnergyImpact() {
  const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');
  const data = timeRange === 'week' ? weeklyData : monthlyData;

  return (
    <div className="min-h-screen bg-[#0A0A0B] p-6 space-y-6 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-4"
      >
        <h1 className="text-2xl text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
          YOUR IMPACT
        </h1>
        <p className="text-sm text-[#A1A1AA]">Track your energy contribution</p>
      </motion.div>

      {/* Total Impact Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-[#1A1A1C] to-[#121214] border border-[#3B82F6]/30 rounded-2xl p-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 to-[#10B981]/10 blur-2xl" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-[#3B82F6]" />
            <span className="text-sm text-[#A1A1AA]">Total Energy Generated</span>
          </div>
          
          <div className="text-5xl text-white mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
            67.8
          </div>
          <div className="text-lg text-[#3B82F6] mb-4">kWh this week</div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#1A1A1C] rounded-lg p-3">
              <div className="text-xs text-[#A1A1AA] mb-1">Daily Avg</div>
              <div className="text-xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                9.7 kWh
              </div>
            </div>
            <div className="bg-[#1A1A1C] rounded-lg p-3">
              <div className="text-xs text-[#A1A1AA] mb-1">Best Day</div>
              <div className="text-xl text-green-500" style={{ fontFamily: 'var(--font-mono)' }}>
                13.5 kWh
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Time Range Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setTimeRange('week')}
          className={`
            flex-1 py-3 rounded-lg transition-all text-sm
            ${timeRange === 'week'
              ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/30'
              : 'bg-[#121214] border border-[#3B82F6]/20 text-[#A1A1AA]'
            }
          `}
          style={{ fontFamily: 'var(--font-body)' }}
        >
          This Week
        </button>
        <button
          onClick={() => setTimeRange('month')}
          className={`
            flex-1 py-3 rounded-lg transition-all text-sm
            ${timeRange === 'month'
              ? 'bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/30'
              : 'bg-[#121214] border border-[#3B82F6]/20 text-[#A1A1AA]'
            }
          `}
          style={{ fontFamily: 'var(--font-body)' }}
        >
          This Month
        </button>
      </div>

      {/* Energy Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
      >
        <h3 className="text-sm text-[#A1A1AA] mb-4">Energy Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          {timeRange === 'week' ? (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
              <XAxis dataKey="day" stroke="#A1A1AA" style={{ fontSize: '10px' }} />
              <YAxis stroke="#A1A1AA" style={{ fontSize: '10px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#121214',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="energy" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={data}>
              <defs>
                <linearGradient id="impactEnergyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
              <XAxis dataKey="week" stroke="#A1A1AA" style={{ fontSize: '10px' }} />
              <YAxis stroke="#A1A1AA" style={{ fontSize: '10px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#121214',
                  border: '1px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Line
                type="monotone"
                dataKey="energy"
                stroke="#3B82F6"
                strokeWidth={2}
                fill="url(#impactEnergyGradient)"
                dot={{ fill: '#3B82F6', r: 3 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </motion.div>

      {/* Environmental Impact */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-br from-green-500/10 to-[#121214] border border-green-500/20 rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Leaf className="w-5 h-5 text-green-500" />
          <h3 className="text-sm text-[#A1A1AA]">Environmental Impact</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white mb-1">CO₂ Offset</div>
              <div className="text-xs text-[#A1A1AA]">This week</div>
            </div>
            <div className="text-2xl text-green-500" style={{ fontFamily: 'var(--font-mono)' }}>
              8.7 kg
            </div>
          </div>

          <div className="h-px bg-[#3B82F6]/20" />

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#A1A1AA]">Equivalent to:</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-white">🌳 Trees planted</span>
                <span className="text-[#3B82F6]" style={{ fontFamily: 'var(--font-mono)' }}>
                  0.4
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white">🚗 Car miles saved</span>
                <span className="text-[#3B82F6]" style={{ fontFamily: 'var(--font-mono)' }}>
                  22.3
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white">💡 Home hours powered</span>
                <span className="text-[#3B82F6]" style={{ fontFamily: 'var(--font-mono)' }}>
                  6.8
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-[#D4AF37]" />
          <h3 className="text-sm text-[#A1A1AA]">Achievements</h3>
        </div>

        <div className="space-y-3">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className={`
                p-4 rounded-lg flex items-center gap-4
                ${achievement.unlocked
                  ? 'bg-gradient-to-r from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/20'
                  : 'bg-[#1A1A1C] border border-[#3B82F6]/10 opacity-60'
                }
              `}
            >
              <div className="text-3xl">{achievement.icon}</div>
              <div className="flex-1">
                <div className="text-white text-sm mb-1">{achievement.title}</div>
                <div className="text-xs text-[#A1A1AA]">
                  {achievement.unlocked ? achievement.date : achievement.requirement}
                </div>
              </div>
              {achievement.unlocked && (
                <div className="text-xs text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-1 rounded">
                  Unlocked
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Comparison Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-[#3B82F6]" />
          <h3 className="text-sm text-[#A1A1AA]">vs. Last Week</h3>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-[#A1A1AA] mb-1">Previous</div>
            <div className="text-xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
              57.2 kWh
            </div>
          </div>
          <div className="text-3xl text-green-500">→</div>
          <div>
            <div className="text-xs text-[#A1A1AA] mb-1">Current</div>
            <div className="text-xl text-green-500" style={{ fontFamily: 'var(--font-mono)' }}>
              67.8 kWh
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#3B82F6]/20">
          <div className="text-center">
            <div className="text-2xl text-green-500 mb-1" style={{ fontFamily: 'var(--font-mono)' }}>
              +18.5%
            </div>
            <div className="text-xs text-[#A1A1AA]">Improvement</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
