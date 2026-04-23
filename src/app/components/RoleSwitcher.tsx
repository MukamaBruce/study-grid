import { motion } from 'motion/react';
import { Shield, Users, Radio } from 'lucide-react';
import { useRole, Role } from '../contexts/RoleContext';

export function RoleSwitcher() {
  const { role, setRole } = useRole();

  const options: { value: Role; label: string; icon: typeof Shield }[] = [
    { value: 'admin', label: 'Admin View', icon: Shield },
    { value: 'controller', label: 'Area Control', icon: Radio },
    { value: 'public', label: 'Public View', icon: Users },
  ];

  return (
    <div className="relative flex items-center bg-[#1A1A1C] border border-[#3B82F6]/20 rounded-lg p-1">
      {/* Animated Background Indicator */}
      <motion.div
        className="absolute h-[calc(100%-8px)] rounded-md"
        animate={{
          x: role === 'admin' ? 4 : role === 'controller' ? '33.33%' : '66.66%',
          width: 'calc(33.33% - 4px)',
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#3B82F6] to-[#3B82F6]/80 rounded-md" />
        {/* Glow effect */}
        <div className="absolute inset-0 bg-[#3B82F6]/20 rounded-md blur-md" />
        {/* Inner glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#3B82F6]/0 via-[#3B82F6]/20 to-[#3B82F6]/0 rounded-md" />
      </motion.div>

      {/* Option Buttons */}
      {options.map((option) => {
        const Icon = option.icon;
        const isActive = role === option.value;

        return (
          <motion.button
            key={option.value}
            onClick={() => setRole(option.value)}
            className={`
              relative z-10 flex items-center gap-2 px-3 py-2 rounded-md transition-colors
              ${isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'}
            `}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: isActive ? 1 : 1.02 }}
          >
            <Icon className="w-4 h-4" />
            <span 
              className="text-sm whitespace-nowrap"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {option.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}