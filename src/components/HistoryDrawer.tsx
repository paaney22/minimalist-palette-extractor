import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, History, Trash2 } from 'lucide-react';
import { PaletteHistoryItem } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: PaletteHistoryItem[];
  onSelectHistory: (item: PaletteHistoryItem) => void;
  onClearHistory: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectHistory,
  onClearHistory,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="history-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-xs"
        >
          <motion.div
            key="history-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-[#F6F4EF] h-full shadow-2xl border-l border-[#E0D9CD] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#E0D9CD] bg-[#F0ECE3]">
              <div className="flex items-center space-x-2">
                <History className="w-4 h-4 text-[#C89B8C]" />
                <h3 className="text-sm font-semibold text-[#3A3735] font-serif">
                  提取历史记录
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-[#E2DBD0] text-[#7A736B] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {history.length === 0 ? (
                <div className="py-12 text-center text-[#8C857B] space-y-2">
                  <History className="w-8 h-8 mx-auto text-[#C5BEB2]" />
                  <p className="text-xs">尚无提取历史</p>
                </div>
              ) : (
                history.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      onSelectHistory(item);
                      onClose();
                    }}
                    className="group p-3 bg-white hover:bg-[#FAF8F5] rounded-2xl border border-[#E5DFD5] hover:border-[#8A9A86] transition-all cursor-pointer shadow-2xs hover:shadow-xs space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#8C857B]">
                      <span>{new Date(item.timestamp).toLocaleString()}</span>
                      <span className="font-mono text-[#8A9A86]">
                        {item.colors.length} 色
                      </span>
                    </div>

                    {/* Swatches preview bar */}
                    <div className="h-6 w-full rounded-xl overflow-hidden flex border border-black/5">
                      {item.colors.map((c) => (
                        <div
                          key={c.id}
                          style={{
                            backgroundColor: c.hex,
                            width: `${c.percentage || 100 / item.colors.length}%`,
                          }}
                          className="h-full"
                        />
                      ))}
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {history.length > 0 && (
              <div className="p-4 border-t border-[#E0D9CD] bg-[#F0ECE3] flex justify-between items-center">
                <button
                  onClick={onClearHistory}
                  className="text-xs text-[#C86B6B] hover:underline inline-flex items-center space-x-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>清空历史</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-1.5 text-xs font-medium text-[#5A534B] bg-[#E5DFD4] rounded-xl cursor-pointer"
                >
                  关闭
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

