import { motion } from 'motion/react';

export function GeometricBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-5">
      {/* Rwandan-inspired geometric patterns */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 100 50 L 50 100 L 0 50 Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-[#3B82F6]" />
            <path d="M 50 25 L 75 50 L 50 75 L 25 50 Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-[#D4AF37]" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Floating animated shapes */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <svg width="60" height="60" viewBox="0 0 60 60">
            <path
              d="M30 0 L60 30 L30 60 L0 30 Z"
              fill="none"
              stroke={i % 2 === 0 ? "#3B82F6" : "#D4AF37"}
              strokeWidth="1"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
