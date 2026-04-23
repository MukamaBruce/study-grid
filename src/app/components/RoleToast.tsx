import { motion, AnimatePresence } from 'motion/react';
import { Shield, Users, Radio, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRole } from '../contexts/RoleContext';

export function RoleToast() {
  const { role } = useRole();
  const [show, setShow] = useState(false);
  const [prevRole, setPrevRole] = useState(role);

  useEffect(() => {
    // Only show toast on role changes, not on initial mount
    if (prevRole !== role) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 2000);
      setPrevRole(role);
      return () => clearTimeout(timer);
    }
  }, [role]);

  const roleConfig = {
    admin: { icon: Shield, label: 'Admin View' },
    controller: { icon: Radio, label: 'Area Control' },
    public: { icon: Users, label: 'Public View' },
  };

  const Icon = roleConfig[role].icon;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          className="fixed top-24 left-1/2 z-50 flex items-center gap-3 bg-[#121214] border border-[#3B82F6]/40 rounded-lg px-4 py-3 shadow-lg shadow-[#3B82F6]/20"
        >
          <div className="flex items-center justify-center w-8 h-8 bg-[#3B82F6]/20 rounded-lg">
            <Icon className="w-4 h-4 text-[#3B82F6]" />
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-white" style={{ fontFamily: 'var(--font-body)' }}>
              Switched to {roleConfig[role].label}
            </span>
            <CheckCircle className="w-4 h-4 text-green-500" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}