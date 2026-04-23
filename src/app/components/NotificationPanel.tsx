import { motion, AnimatePresence } from 'motion/react';
import { X, AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  timestamp: string;
  walkwayId?: string;
}

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
}

const notificationStyles = {
  info: { icon: Info, color: 'text-[#3B82F6]', bg: 'bg-[#3B82F6]/10', border: 'border-[#3B82F6]/30' },
  warning: { icon: AlertTriangle, color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
  success: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/30' },
  error: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' },
};

export function NotificationPanel({ isOpen, onClose, notifications }: NotificationPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed right-0 top-0 h-full w-96 bg-[#121214] border-l border-[#3B82F6]/20 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#3B82F6]/20 flex items-center justify-between">
              <div>
                <h2 className="text-xl text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                  NOTIFICATIONS
                </h2>
                <p className="text-sm text-[#A1A1AA]">{notifications.length} unread</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-[#1A1A1C] rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#A1A1AA]" />
              </button>
            </div>

            {/* Notifications List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {notifications.map((notification, index) => {
                const style = notificationStyles[notification.type];
                const Icon = style.icon;

                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`
                      p-4 rounded-lg border cursor-pointer
                      hover:bg-[#1A1A1C] transition-all duration-300
                      ${style.bg} ${style.border}
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className={`w-5 h-5 mt-0.5 ${style.color}`} />
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm text-white mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                          {notification.title}
                        </h3>
                        <p className="text-xs text-[#A1A1AA] mb-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#A1A1AA]">{notification.timestamp}</span>
                          {notification.walkwayId && (
                            <span className="text-xs text-[#3B82F6]">
                              Walkway {notification.walkwayId}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[#3B82F6]/20">
              <button className="w-full py-2 px-4 bg-[#3B82F6] hover:bg-[#3B82F6]/80 text-white rounded-lg transition-colors">
                Mark All as Read
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
