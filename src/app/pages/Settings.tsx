import { motion } from 'motion/react';
import { useState } from 'react';
import { User, Shield, Bell, Palette, Plus, Trash2, Edit } from 'lucide-react';

interface UserRole {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'operator' | 'analyst';
  permissions: string[];
  lastActive: string;
}

const mockUsers: UserRole[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah.chen@nexusgrid.com',
    role: 'admin',
    permissions: ['view', 'edit', 'delete', 'manage_users', 'export'],
    lastActive: '2 min ago'
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    email: 'marcus.j@nexusgrid.com',
    role: 'operator',
    permissions: ['view', 'edit', 'export'],
    lastActive: '1 hour ago'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    email: 'elena.r@nexusgrid.com',
    role: 'analyst',
    permissions: ['view', 'export'],
    lastActive: '3 hours ago'
  },
];

const walkways = [
  { id: 'WK-001', name: 'Main Plaza', location: 'Sector A, Floor 1', status: 'active' },
  { id: 'WK-002', name: 'North Corridor', location: 'Sector B, Floor 1', status: 'active' },
  { id: 'WK-003', name: 'South Wing', location: 'Sector C, Floor 2', status: 'maintenance' },
  { id: 'WK-004', name: 'East Entrance', location: 'Sector D, Floor 1', status: 'active' },
  { id: 'WK-005', name: 'West Exit', location: 'Sector E, Floor 1', status: 'active' },
];

const roleColors = {
  admin: 'bg-red-500/20 text-red-500 border-red-500/30',
  operator: 'bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30',
  analyst: 'bg-green-500/20 text-green-500 border-green-500/30',
};

export function Settings() {
  const [activeTab, setActiveTab] = useState<'users' | 'walkways' | 'notifications' | 'theme'>('users');
  const [accentColor, setAccentColor] = useState('#3B82F6');

  const tabs = [
    { id: 'users', label: 'User Management', icon: User },
    { id: 'walkways', label: 'Walkway Config', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'theme', label: 'Theme', icon: Palette },
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
          SETTINGS
        </h1>
        <p className="text-[#A1A1AA]">Configure system preferences and manage users</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#3B82F6]/20">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`
                flex items-center gap-2 px-6 py-3 border-b-2 transition-colors
                ${activeTab === tab.id
                  ? 'border-[#3B82F6] text-white'
                  : 'border-transparent text-[#A1A1AA] hover:text-white'
                }
              `}
              style={{ fontFamily: 'var(--font-body)' }}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                USER ROLES & PERMISSIONS
              </h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#3B82F6] hover:bg-[#3B82F6]/80 text-white rounded-lg transition-colors">
                <Plus className="w-4 h-4" />
                Add User
              </button>
            </div>

            <div className="space-y-4">
              {mockUsers.map((user, index) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6 hover:border-[#3B82F6] transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#3B82F6] to-[#D4AF37] rounded-lg flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-lg text-white" style={{ fontFamily: 'var(--font-body)' }}>
                            {user.name}
                          </h3>
                          <span className={`px-3 py-1 rounded-full text-xs border ${roleColors[user.role]}`}>
                            {user.role}
                          </span>
                        </div>
                        <p className="text-sm text-[#A1A1AA] mb-3">{user.email}</p>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-[#A1A1AA]">Last active: {user.lastActive}</span>
                          <span className="text-xs text-[#A1A1AA]">•</span>
                          <div className="flex flex-wrap gap-2">
                            {user.permissions.map((perm) => (
                              <span
                                key={perm}
                                className="px-2 py-1 bg-[#1A1A1C] text-xs text-[#3B82F6] rounded"
                              >
                                {perm}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors">
                        <Edit className="w-4 h-4 text-[#A1A1AA]" />
                      </button>
                      <button className="p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Permission Matrix */}
            <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6 mt-6">
              <h3 className="text-lg text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                PERMISSION MATRIX
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#3B82F6]/20">
                      <th className="text-left py-3 px-4 text-[#A1A1AA] text-sm">Role</th>
                      <th className="text-center py-3 px-4 text-[#A1A1AA] text-sm">View</th>
                      <th className="text-center py-3 px-4 text-[#A1A1AA] text-sm">Edit</th>
                      <th className="text-center py-3 px-4 text-[#A1A1AA] text-sm">Delete</th>
                      <th className="text-center py-3 px-4 text-[#A1A1AA] text-sm">Manage Users</th>
                      <th className="text-center py-3 px-4 text-[#A1A1AA] text-sm">Export</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#3B82F6]/10">
                      <td className="py-3 px-4 text-white">Admin</td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                    </tr>
                    <tr className="border-b border-[#3B82F6]/10">
                      <td className="py-3 px-4 text-white">Operator</td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-red-500">✗</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-red-500">✗</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-white">Analyst</td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-red-500">✗</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-red-500">✗</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-red-500">✗</span></td>
                      <td className="py-3 px-4 text-center"><span className="text-green-500">✓</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'walkways' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                WALKWAY CONFIGURATION
              </h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#3B82F6] hover:bg-[#3B82F6]/80 text-white rounded-lg transition-colors">
                <Plus className="w-4 h-4" />
                Add Walkway
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {walkways.map((walkway, index) => (
                <motion.div
                  key={walkway.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6 hover:border-[#3B82F6] transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg text-white" style={{ fontFamily: 'var(--font-body)' }}>
                          {walkway.name}
                        </h3>
                        <span className={`
                          w-2 h-2 rounded-full 
                          ${walkway.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}
                        `} />
                      </div>
                      <p className="text-xs text-[#A1A1AA]">{walkway.id}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors">
                        <Edit className="w-4 h-4 text-[#A1A1AA]" />
                      </button>
                      <button className="p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[#A1A1AA]">Location:</span>
                      <span className="text-white">{walkway.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#A1A1AA]">Status:</span>
                      <span className={`capitalize ${walkway.status === 'active' ? 'text-green-500' : 'text-yellow-500'}`}>
                        {walkway.status}
                      </span>
                    </div>
                  </div>

                  <button className="w-full mt-4 py-2 px-4 bg-[#1A1A1C] hover:bg-[#2A2A2C] text-white rounded-lg transition-colors text-sm">
                    Configure
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'notifications' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h2 className="text-xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              NOTIFICATION PREFERENCES
            </h2>

            <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6 space-y-4">
              {[
                { label: 'Critical Alerts', description: 'Get notified of critical system failures', enabled: true },
                { label: 'Maintenance Reminders', description: 'Scheduled maintenance notifications', enabled: true },
                { label: 'Performance Reports', description: 'Daily performance summaries', enabled: false },
                { label: 'Energy Threshold', description: 'Alert when energy drops below threshold', enabled: true },
                { label: 'Traffic Updates', description: 'High traffic volume notifications', enabled: false },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-[#1A1A1C] rounded-lg"
                >
                  <div>
                    <p className="text-white mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                      {item.label}
                    </p>
                    <p className="text-sm text-[#A1A1AA]">{item.description}</p>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input type="checkbox" defaultChecked={item.enabled} className="sr-only peer" />
                    <span className="absolute inset-0 bg-[#2A2A2C] rounded-full cursor-pointer peer-checked:bg-[#3B82F6] transition-colors">
                      <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6" />
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'theme' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h2 className="text-xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              THEME CUSTOMIZATION
            </h2>

            <div className="bg-[#121214] border border-[#3B82F6]/20 rounded-lg p-6">
              <h3 className="text-lg text-white mb-4">Accent Color</h3>
              <div className="grid grid-cols-6 gap-4">
                {['#3B82F6', '#10B981', '#D4AF37', '#8B5CF6', '#EC4899', '#EF4444'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setAccentColor(color)}
                    className={`
                      w-full aspect-square rounded-lg transition-all
                      ${accentColor === color ? 'ring-4 ring-white ring-offset-4 ring-offset-[#0A0A0B]' : 'hover:scale-110'}
                    `}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>

              <div className="mt-6 p-4 bg-[#1A1A1C] rounded-lg">
                <p className="text-sm text-[#A1A1AA] mb-2">Preview</p>
                <div className="flex items-center gap-4">
                  <button
                    className="px-6 py-2 rounded-lg text-white transition-colors"
                    style={{ backgroundColor: accentColor }}
                  >
                    Primary Button
                  </button>
                  <div
                    className="px-4 py-2 border-2 rounded-lg"
                    style={{ borderColor: accentColor, color: accentColor }}
                  >
                    Accent Border
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
