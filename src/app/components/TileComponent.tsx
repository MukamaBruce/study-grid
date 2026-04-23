import { motion } from 'motion/react';

interface TileComponentProps {
  id: string;
  status: 'excellent' | 'good' | 'warning' | 'critical' | 'offline';
  output: number;
  onClick?: (id: string) => void;
  isSelected?: boolean;
}

const statusColors = {
  excellent: 'bg-green-500 shadow-green-500/50',
  good: 'bg-[#3B82F6] shadow-[#3B82F6]/50',
  warning: 'bg-yellow-500 shadow-yellow-500/50',
  critical: 'bg-red-500 shadow-red-500/50',
  offline: 'bg-gray-600 shadow-gray-600/50',
};

export function TileComponent({ id, status, output, onClick, isSelected }: TileComponentProps) {
  return (
    <motion.button
      onClick={() => onClick?.(id)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative w-8 h-8 rounded border transition-all duration-300
        ${isSelected ? 'ring-2 ring-[#D4AF37] ring-offset-2 ring-offset-[#0A0A0B]' : ''}
        ${statusColors[status]}
        hover:shadow-lg
      `}
      title={`Tile ${id} - ${status} - ${output}W`}
    >
      {/* Pulse Animation for Critical Status */}
      {status === 'critical' && (
        <motion.div
          className="absolute inset-0 rounded bg-red-500"
          animate={{ opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      
      {/* Active Indicator */}
      {status !== 'offline' && (
        <motion.div
          className="absolute inset-1 rounded-sm bg-white/20"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </motion.button>
  );
}
