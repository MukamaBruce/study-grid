import { motion } from 'motion/react';
import { User, Award, TrendingUp, Calendar, Settings, LogOut, Share2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const historyData = [
  { month: 'Jan', energy: 156 },
  { month: 'Feb', energy: 189 },
  { month: 'Mar', energy: 234 },
  { month: 'Apr', energy: 267 },
];

const stats = [
  { label: 'Total Energy', value: '846.2 kWh', icon: TrendingUp, color: 'text-[#3B82F6]' },
  { label: 'Days Active', value: '94', icon: Calendar, color: 'text-green-500' },
  { label: 'Achievements', value: '12', icon: Award, color: 'text-[#D4AF37]' },
];

const milestones = [
  { title: '100 kWh Milestone', progress: 84.6, target: 100 },
  { title: '50 Days Streak', progress: 100, target: 50, completed: true },
  { title: 'Top 100 Rank', progress: 42, target: 100 },
];

export function Profile() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] p-6 space-y-6 max-w-md mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-4"
      >
        <h1 className="text-2xl text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
          PROFILE
        </h1>
        <p className="text-sm text-[#A1A1AA]">Your energy journey</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-[#1A1A1C] to-[#121214] border border-[#3B82F6]/30 rounded-2xl p-6 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[#3B82F6]/5 blur-2xl" />
        
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#3B82F6] to-[#10B981] rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl text-white mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                  Energy User
                </h2>
                <p className="text-sm text-[#A1A1AA]">Member since Mar 2026</p>
              </div>
            </div>
            <button className="p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-[#A1A1AA]" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="text-center"
                >
                  <Icon className={`w-5 h-5 ${stat.color} mx-auto mb-2`} />
                  <div className="text-lg text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#A1A1AA]">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Energy History Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
      >
        <h3 className="text-sm text-[#A1A1AA] mb-4">Energy History</h3>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={historyData}>
            <defs>
              <linearGradient id="profileEnergyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1C" />
            <XAxis dataKey="month" stroke="#A1A1AA" style={{ fontSize: '10px' }} />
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
              fill="url(#profileEnergyGradient)"
              dot={{ fill: '#3B82F6', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Milestones */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-6"
      >
        <h3 className="text-sm text-[#A1A1AA] mb-4">Current Milestones</h3>
        <div className="space-y-4">
          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white">{milestone.title}</span>
                <span className="text-xs text-[#A1A1AA]" style={{ fontFamily: 'var(--font-mono)' }}>
                  {milestone.completed ? 'Completed!' : `${milestone.progress.toFixed(0)}%`}
                </span>
              </div>
              <div className="h-2 bg-[#1A1A1C] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${milestone.progress}%` }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                  className={`
                    h-full rounded-full
                    ${milestone.completed
                      ? 'bg-gradient-to-r from-green-500 to-[#10B981]'
                      : 'bg-gradient-to-r from-[#3B82F6] to-[#10B981]'
                    }
                  `}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Ranking Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/20 rounded-xl p-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
            <Award className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <div className="flex-1">
            <div className="text-sm text-[#A1A1AA] mb-1">City Ranking</div>
            <div className="text-2xl text-white" style={{ fontFamily: 'var(--font-mono)' }}>
              #247
            </div>
            <div className="text-xs text-green-500">↑ 12 spots this week</div>
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="space-y-3"
      >
        <button className="w-full bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4 flex items-center justify-between hover:border-[#3B82F6]/40 transition-colors">
          <div className="flex items-center gap-3">
            <Share2 className="w-5 h-5 text-[#3B82F6]" />
            <span className="text-white" style={{ fontFamily: 'var(--font-body)' }}>
              Share Your Impact
            </span>
          </div>
          <div className="text-[#A1A1AA]">→</div>
        </button>

        <button className="w-full bg-[#121214] border border-[#3B82F6]/20 rounded-xl p-4 flex items-center justify-between hover:border-[#3B82F6]/40 transition-colors">
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-[#A1A1AA]" />
            <span className="text-white" style={{ fontFamily: 'var(--font-body)' }}>
              Account Settings
            </span>
          </div>
          <div className="text-[#A1A1AA]">→</div>
        </button>

        <button className="w-full bg-[#121214] border border-red-500/20 rounded-xl p-4 flex items-center justify-between hover:border-red-500/40 transition-colors">
          <div className="flex items-center gap-3">
            <LogOut className="w-5 h-5 text-red-500" />
            <span className="text-red-500" style={{ fontFamily: 'var(--font-body)' }}>
              Sign Out
            </span>
          </div>
        </button>
      </motion.div>

      {/* App Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center text-xs text-[#A1A1AA] py-4"
      >
        <p>Nexus Grid v1.0</p>
        <p className="mt-1">Powering Kigali's Future</p>
      </motion.div>
    </div>
  );
}
