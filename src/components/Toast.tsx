import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key="toast-popup"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="fixed bottom-6 right-6 z-50 flex items-center space-x-2.5 bg-[#3A3735] text-white px-4 py-3 rounded-2xl shadow-2xl border border-white/10"
        >
          <CheckCircle2 className="w-5 h-5 text-[#8A9A86] shrink-0" />
          <span className="text-xs font-medium font-sans">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

