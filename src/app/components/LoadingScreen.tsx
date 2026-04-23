import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#0A0A0B] flex items-center justify-center z-50">
      <div className="flex flex-col items-center gap-8">
        {/* Animated Logo */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative"
        >
          <div className="absolute inset-0 blur-2xl bg-[#3B82F6] opacity-50 rounded-full" />
          <Zap className="w-24 h-24 text-[#3B82F6] relative z-10" />
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <Zap className="w-24 h-24 text-[#D4AF37] opacity-30" />
          </motion.div>
        </motion.div>

        {/* Text */}
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl text-white mb-2"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            NEXUS GRID
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[#A1A1AA]"
          >
            Initializing energy systems...
          </motion.p>
        </div>

        {/* Progress Bar */}
        <motion.div className="w-64 h-1 bg-[#1A1A1C] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#3B82F6] to-[#D4AF37]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </div>
  );
}
