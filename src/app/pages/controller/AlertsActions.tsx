import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, CheckCircle, UserPlus, X } from 'lucide-react';
import { useState } from 'react';

interface Alert {
  id: string;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  description: string;
  location: string;
  walkwayId: string;
  timestamp: Date;
  status: 'active' | 'acknowledged' | 'assigned' | 'resolved';
}

const mockAlerts: Alert[] = [
  {
    id: 'ALT-001',
    severity: 'critical',
    title: 'Multiple Tile Failure',
    description: '8 tiles offline in cluster formation - immediate attention required',
    location: 'Arena East Entrance, Section C',
    walkwayId: 'WK-001',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    status: 'active',
  },
  {
    id: 'ALT-002',
    severity: 'critical',
    title: 'Temperature Critical',
    description: 'Thermal threshold exceeded - potential equipment damage risk',
    location: 'Arena West Plaza, Section B',
    walkwayId: 'WK-002',
    timestamp: new Date(Date.now() - 12 * 60 * 1000),
    status: 'active',
  },
  {
    id: 'ALT-003',
    severity: 'high',
    title: 'Power Output Degradation',
    description: '35% reduction in expected output - investigation needed',
    location: 'Presidential Boulevard, Zone 3',
    walkwayId: 'WK-004',
    timestamp: new Date(Date.now() - 28 * 60 * 1000),
    status: 'acknowledged',
  },
  {
    id: 'ALT-004',
    severity: 'high',
    title: 'Communication Loss',
    description: 'Intermittent data transmission from tile sensors',
    location: 'Embassy Row, North Section',
    walkwayId: 'WK-005',
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    status: 'assigned',
  },
  {
    id: 'ALT-005',
    severity: 'medium',
    title: 'Unusual Traffic Pattern',
    description: 'Traffic density exceeds normal parameters',
    location: 'Convention Center Link',
    walkwayId: 'WK-006',
    timestamp: new Date(Date.now() - 67 * 60 * 1000),
    status: 'active',
  },
];

export function AlertsActions() {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [actionInProgress, setActionInProgress] = useState(false);

  const handleAction = (alertId: string, action: 'acknowledge' | 'assign' | 'resolve') => {
    setActionInProgress(true);
    
    setTimeout(() => {
      setAlerts(prev => prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, status: action === 'acknowledge' ? 'acknowledged' : action === 'assign' ? 'assigned' : 'resolved' }
          : alert
      ));
      setActionInProgress(false);
      setSelectedAlert(null);
    }, 1000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-500/40 bg-red-500/10';
      case 'high': return 'border-yellow-500/40 bg-yellow-500/10';
      default: return 'border-[#3B82F6]/40 bg-[#3B82F6]/10';
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500 text-white';
      case 'high': return 'bg-yellow-500 text-black';
      default: return 'bg-[#3B82F6] text-white';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-500/20 text-red-500 border-red-500/30';
      case 'acknowledged': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30';
      case 'assigned': return 'bg-blue-500/20 text-blue-500 border-blue-500/30';
      case 'resolved': return 'bg-green-500/20 text-green-500 border-green-500/30';
      default: return 'bg-[#3B82F6]/20 text-[#3B82F6] border-[#3B82F6]/30';
    }
  };

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const activeAlerts = alerts.filter(a => a.status === 'active');
  const inProgressAlerts = alerts.filter(a => a.status === 'acknowledged' || a.status === 'assigned');

  return (
    <div className="min-h-screen bg-[#0A0A0B] pb-24">
      {/* Header */}
      <div className="bg-[#121214] border-b border-[#3B82F6]/20 px-6 py-6 sticky top-0 z-20">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 
            className="text-xl text-white mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            ALERTS & ACTIONS
          </h1>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
              <div 
                className="text-2xl text-white mb-1"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {activeAlerts.length}
              </div>
              <div className="text-xs text-red-500 uppercase tracking-wider">
                Active Alerts
              </div>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3">
              <div 
                className="text-2xl text-white mb-1"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {inProgressAlerts.length}
              </div>
              <div className="text-xs text-yellow-500 uppercase tracking-wider">
                In Progress
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Alerts List */}
      <div className="p-6 space-y-4">
        {/* Critical & Active Alerts */}
        {activeAlerts.length > 0 && (
          <div>
            <h2 
              className="text-sm text-white uppercase tracking-wider mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Requires Immediate Action
            </h2>
            
            <div className="space-y-3">
              {activeAlerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedAlert(alert)}
                    className={`
                      w-full border rounded-xl p-4 text-left transition-colors
                      hover:border-[#3B82F6]/60
                      ${getSeverityColor(alert.severity)}
                    `}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span 
                            className={`px-2 py-1 rounded text-xs uppercase tracking-wider ${getSeverityBadge(alert.severity)}`}
                            style={{ fontFamily: 'var(--font-body)' }}
                          >
                            {alert.severity}
                          </span>
                          <span className="text-xs text-[#A1A1AA]">{alert.id}</span>
                        </div>
                        
                        <h3 
                          className="text-white text-sm font-medium mb-1"
                          style={{ fontFamily: 'var(--font-body)' }}
                        >
                          {alert.title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-xs text-[#A1A1AA] mb-2 pl-13">
                      {alert.description}
                    </p>
                    
                    <div className="flex items-center justify-between pl-13">
                      <span className="text-xs text-[#A1A1AA]">
                        {alert.location}
                      </span>
                      <span className="text-xs text-[#A1A1AA]">
                        {formatTime(alert.timestamp)}
                      </span>
                    </div>
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* In Progress Alerts */}
        {inProgressAlerts.length > 0 && (
          <div>
            <h2 
              className="text-sm text-white uppercase tracking-wider mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              In Progress
            </h2>
            
            <div className="space-y-3">
              {inProgressAlerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedAlert(alert)}
                    className="w-full bg-[#121214] border border-[#3B82F6]/20 hover:border-[#3B82F6]/40 rounded-xl p-4 text-left transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#A1A1AA]">{alert.id}</span>
                      <span 
                        className={`px-2 py-1 rounded text-xs uppercase tracking-wider border ${getStatusBadge(alert.status)}`}
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        {alert.status}
                      </span>
                    </div>
                    
                    <h3 
                      className="text-white text-sm mb-1"
                      style={{ fontFamily: 'var(--font-body)' }}
                    >
                      {alert.title}
                    </h3>
                    
                    <span className="text-xs text-[#A1A1AA]">
                      {alert.location}
                    </span>
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Alert Action Modal */}
      <AnimatePresence>
        {selectedAlert && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAlert(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Modal */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-[#121214] border-t border-[#3B82F6]/40 rounded-t-2xl z-50 max-h-[80vh] overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span 
                        className={`px-2 py-1 rounded text-xs uppercase tracking-wider ${getSeverityBadge(selectedAlert.severity)}`}
                      >
                        {selectedAlert.severity}
                      </span>
                      <span className="text-xs text-[#A1A1AA]">{selectedAlert.id}</span>
                    </div>
                    
                    <h3 
                      className="text-xl text-white mb-2"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {selectedAlert.title}
                    </h3>
                    
                    <p className="text-sm text-[#A1A1AA]">
                      {selectedAlert.description}
                    </p>
                  </div>
                  
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedAlert(null)}
                    className="p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-[#A1A1AA]" />
                  </motion.button>
                </div>

                {/* Details */}
                <div className="bg-[#1A1A1C] border border-[#3B82F6]/20 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A1A1AA]">Location:</span>
                    <span className="text-white">{selectedAlert.location}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A1A1AA]">Walkway ID:</span>
                    <span className="text-white">{selectedAlert.walkwayId}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A1A1AA]">Time:</span>
                    <span className="text-white">{formatTime(selectedAlert.timestamp)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A1A1AA]">Status:</span>
                    <span 
                      className={`px-2 py-1 rounded text-xs uppercase border ${getStatusBadge(selectedAlert.status)}`}
                    >
                      {selectedAlert.status}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                {selectedAlert.status === 'active' && (
                  <div className="space-y-3">
                    <h4 
                      className="text-sm text-white uppercase tracking-wider"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Available Actions
                    </h4>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAction(selectedAlert.id, 'acknowledge')}
                      disabled={actionInProgress}
                      className="w-full bg-yellow-500/10 border border-yellow-500/30 hover:border-yellow-500/50 rounded-xl p-4 transition-colors disabled:opacity-50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-yellow-500" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="text-white text-sm mb-1">Acknowledge</div>
                          <div className="text-xs text-[#A1A1AA]">Confirm awareness of alert</div>
                        </div>
                      </div>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAction(selectedAlert.id, 'assign')}
                      disabled={actionInProgress}
                      className="w-full bg-[#3B82F6]/10 border border-[#3B82F6]/30 hover:border-[#3B82F6]/50 rounded-xl p-4 transition-colors disabled:opacity-50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#3B82F6]/20 rounded-lg flex items-center justify-center">
                          <UserPlus className="w-5 h-5 text-[#3B82F6]" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="text-white text-sm mb-1">Assign</div>
                          <div className="text-xs text-[#A1A1AA]">Assign to field team</div>
                        </div>
                      </div>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAction(selectedAlert.id, 'resolve')}
                      disabled={actionInProgress}
                      className="w-full bg-green-500/10 border border-green-500/30 hover:border-green-500/50 rounded-xl p-4 transition-colors disabled:opacity-50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </div>
                        <div className="flex-1 text-left">
                          <div className="text-white text-sm mb-1">Resolve</div>
                          <div className="text-xs text-[#A1A1AA]">Mark as resolved</div>
                        </div>
                      </div>
                    </motion.button>
                  </div>
                )}

                {/* Processing Indicator */}
                <AnimatePresence>
                  {actionInProgress && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-green-500/10 border border-green-500/30 rounded-xl p-4"
                    >
                      <div className="flex items-center gap-3">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-green-500 border-t-transparent rounded-full"
                        />
                        <span className="text-sm text-green-500">Processing action...</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
