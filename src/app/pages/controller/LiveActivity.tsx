import { motion } from 'motion/react';
import { Activity, TrendingUp, AlertTriangle, Zap, Users, ThermometerSun, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router';

interface ActivityEvent {
  id: string;
  type: 'spike' | 'alert' | 'info' | 'performance';
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  location: string;
  walkwayId: string;
  timestamp: Date;
}

const generateEvents = (): ActivityEvent[] => {
  return [
    {
      id: '1',
      type: 'spike',
      priority: 'high',
      title: 'High Traffic Spike',
      description: '348% increase in foot traffic detected',
      location: 'Kigali Arena East Entrance',
      walkwayId: 'WK-001',
      timestamp: new Date(Date.now() - 2 * 60 * 1000),
    },
    {
      id: '2',
      type: 'alert',
      priority: 'high',
      title: 'Tile Cluster Overheating',
      description: 'Section B showing elevated temperatures',
      location: 'Arena West Plaza',
      walkwayId: 'WK-002',
      timestamp: new Date(Date.now() - 8 * 60 * 1000),
    },
    {
      id: '3',
      type: 'performance',
      priority: 'medium',
      title: 'Peak Efficiency Achieved',
      description: '98.2% system efficiency recorded',
      location: 'Presidential Boulevard',
      walkwayId: 'WK-004',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
    },
    {
      id: '4',
      type: 'info',
      priority: 'low',
      title: 'Tile Maintenance Complete',
      description: '12 tiles serviced and back online',
      location: 'Convention Center Link',
      walkwayId: 'WK-006',
      timestamp: new Date(Date.now() - 32 * 60 * 1000),
    },
    {
      id: '5',
      type: 'spike',
      priority: 'medium',
      title: 'Event Activity Detected',
      description: 'Concert ending, traffic expected to increase',
      location: 'Kigali Arena VIP Access',
      walkwayId: 'WK-003',
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
    },
    {
      id: '6',
      type: 'alert',
      priority: 'medium',
      title: 'Output Degradation',
      description: '3 tiles showing reduced performance',
      location: 'Embassy Row',
      walkwayId: 'WK-005',
      timestamp: new Date(Date.now() - 67 * 60 * 1000),
    },
    {
      id: '7',
      type: 'info',
      priority: 'low',
      title: 'Routine Diagnostics Complete',
      description: 'All systems operating normally',
      location: 'Kigali Heights Plaza',
      walkwayId: 'WK-007',
      timestamp: new Date(Date.now() - 89 * 60 * 1000),
    },
  ];
};

const formatTimeAgo = (date: Date): string => {
  const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

export function LiveActivity() {
  const [events, setEvents] = useState<ActivityEvent[]>(generateEvents());
  const [filter, setFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  useEffect(() => {
    // Simulate new events
    const interval = setInterval(() => {
      const newEvent: ActivityEvent = {
        id: String(Date.now()),
        type: ['spike', 'alert', 'info', 'performance'][Math.floor(Math.random() * 4)] as any,
        priority: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)] as any,
        title: 'New Activity Detected',
        description: 'Real-time event update',
        location: 'Various Locations',
        walkwayId: 'WK-001',
        timestamp: new Date(),
      };
      setEvents(prev => [newEvent, ...prev].slice(0, 20));
    }, 30000); // Add new event every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(e => e.priority === filter);

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'spike': return Users;
      case 'alert': return AlertTriangle;
      case 'performance': return TrendingUp;
      default: return Activity;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500/30 bg-red-500/5';
      case 'medium': return 'border-yellow-500/30 bg-yellow-500/5';
      default: return 'border-[#3B82F6]/20 bg-[#3B82F6]/5';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-500 border-red-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      default: return 'bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30';
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] pb-24">
      {/* Header */}
      <div className="bg-[#121214] border-b border-[#3B82F6]/20 px-6 py-6 sticky top-0 z-20">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 
                className="text-xl text-white mb-1"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                LIVE ACTIVITY
              </h1>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-xs text-[#A1A1AA]">Real-time monitoring</span>
              </div>
            </div>
            
            <div className="text-right">
              <div 
                className="text-2xl text-white"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {filteredEvents.length}
              </div>
              <div className="text-xs text-[#A1A1AA]">events</div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2">
            {['all', 'high', 'medium', 'low'].map((f) => (
              <motion.button
                key={f}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(f as any)}
                className={`
                  px-4 py-2 rounded-lg text-xs uppercase tracking-wider transition-colors
                  ${filter === f 
                    ? 'bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/40' 
                    : 'bg-[#1A1A1C] text-[#A1A1AA] border border-[#3B82F6]/20 hover:border-[#3B82F6]/40'
                  }
                `}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {f}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Events List */}
      <div className="p-6 space-y-3">
        {filteredEvents.map((event, index) => {
          const Icon = getEventIcon(event.type);
          
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link to={`/controller/walkway/${event.walkwayId}`}>
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  className={`
                    border rounded-xl p-4 hover:border-[#3B82F6]/40 transition-colors
                    ${getPriorityColor(event.priority)}
                  `}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`
                      w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                      ${event.priority === 'high' ? 'bg-red-500/20' : ''}
                      ${event.priority === 'medium' ? 'bg-yellow-500/20' : ''}
                      ${event.priority === 'low' ? 'bg-[#3B82F6]/20' : ''}
                    `}>
                      <Icon className={`
                        w-5 h-5
                        ${event.priority === 'high' ? 'text-red-500' : ''}
                        ${event.priority === 'medium' ? 'text-yellow-500' : ''}
                        ${event.priority === 'low' ? 'text-[#3B82F6]' : ''}
                      `} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 
                          className="text-white text-sm font-medium"
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {event.title}
                        </h3>
                        
                        <span 
                          className={`
                            px-2 py-1 rounded text-xs uppercase tracking-wider border flex-shrink-0
                            ${getPriorityBadgeColor(event.priority)}
                          `}
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {event.priority}
                        </span>
                      </div>
                      
                      <p className="text-xs text-[#A1A1AA] mb-2">
                        {event.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#A1A1AA]">
                          {event.location}
                        </span>
                        <span className="text-xs text-[#A1A1AA]">
                          {formatTimeAgo(event.timestamp)}
                        </span>
                      </div>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="w-5 h-5 text-[#A1A1AA] flex-shrink-0" />
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
