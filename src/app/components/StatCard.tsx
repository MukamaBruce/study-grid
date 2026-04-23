import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  unit?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

const variantStyles = {
  default: 'border-blue-500/30 bg-gradient-to-br from-[#121214] to-[#0A0A0B]',
  success: 'border-green-500/30 bg-gradient-to-br from-[#121214] to-[#0A0A0B]',
  warning: 'border-yellow-500/30 bg-gradient-to-br from-[#121214] to-[#0A0A0B]',
  danger: 'border-red-500/30 bg-gradient-to-br from-[#121214] to-[#0A0A0B]',
};

const iconVariantStyles = {
  default: 'text-[#3B82F6] bg-[#3B82F6]/10',
  success: 'text-green-500 bg-green-500/10',
  warning: 'text-yellow-500 bg-yellow-500/10',
  danger: 'text-red-500 bg-red-500/10',
};

export function StatCard({ title, value, unit, icon: Icon, trend, variant = 'default' }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)' }}
      transition={{ duration: 0.3 }}
      className={`
        relative overflow-hidden rounded-lg border-2 p-6 backdrop-blur-sm
        transition-all duration-300 hover:border-[#3B82F6]
        ${variantStyles[variant]}
      `}
    >
      {/* Geometric Pattern Overlay */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="currentColor" className="text-[#3B82F6]" />
          <path d="M50 25 L75 50 L50 75 L25 50 Z" fill="currentColor" className="text-[#D4AF37]" />
        </svg>
      </div>

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[#A1A1AA] text-sm mb-2" style={{ fontFamily: 'var(--font-body)' }}>
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <h2 
              className="text-4xl text-white tracking-tight" 
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {value}
            </h2>
            {unit && (
              <span className="text-[#A1A1AA] text-lg" style={{ fontFamily: 'var(--font-body)' }}>
                {unit}
              </span>
            )}
          </div>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span className={`text-sm ${trend.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              </span>
              <span className="text-[#A1A1AA] text-xs">vs last period</span>
            </div>
          )}
        </div>
        
        <div className={`p-3 rounded-lg ${iconVariantStyles[variant]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-[#3B82F6]/0 via-[#3B82F6]/5 to-[#3B82F6]/0"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
      />
    </motion.div>
  );
}
