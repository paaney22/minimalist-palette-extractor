import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sliders, RotateCcw } from 'lucide-react';
import { ExtractionSettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ExtractionSettings;
  onUpdateSettings: (newSettings: Partial<ExtractionSettings>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="settings-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
        >
          <motion.div
            key="settings-modal"
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ type: 'spring', damping: 26, stiffness: 340 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#F6F4EF] rounded-3xl border border-[#E0D9CD] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E0D9CD] bg-[#F0ECE3]">
              <div className="flex items-center space-x-2">
                <Sliders className="w-5 h-5 text-[#78848F]" />
                <h3 className="text-base font-semibold text-[#3A3735] font-serif">
                  色彩提取参数设置
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-[#E2DBD0] text-[#7A736B] transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Body */}
            <div className="p-6 space-y-5">
              {/* Color Count */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-medium text-[#3A3735]">提取色彩数量</label>
                  <span className="font-mono text-[#8A9A86] font-bold">
                    {settings.colorCount} 色
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {[4, 6, 8, 10, 12].map((num) => (
                    <button
                      key={num}
                      onClick={() => onUpdateSettings({ colorCount: num })}
                      className={`flex-1 py-1.5 text-xs font-mono font-medium rounded-xl border transition-all cursor-pointer ${
                        settings.colorCount === num
                          ? 'bg-[#8A9A86] text-white border-[#788874] shadow-2xs'
                          : 'bg-[#EFECE6] text-[#5A534B] border-[#DCD5C9] hover:bg-[#E7E2D8]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grouping similar colors toggle */}
              <div className="flex items-center justify-between pt-2 border-t border-[#E5DFD5]">
                <div>
                  <p className="text-xs font-medium text-[#3A3735]">智能合并相似色</p>
                  <p className="text-[11px] text-[#8C857B]">
                    开启后过滤过度相近的细微微调色，保证色系丰富度
                  </p>
                </div>
                <button
                  onClick={() =>
                    onUpdateSettings({ groupSimilar: !settings.groupSimilar })
                  }
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                    settings.groupSimilar ? 'bg-[#8A9A86]' : 'bg-[#D5CEC2]'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform ${
                      settings.groupSimilar ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-[#E0D9CD] bg-[#F0ECE3] flex items-center justify-between">
              <button
                onClick={() =>
                  onUpdateSettings({
                    colorCount: 6,
                    sampleInterval: 2,
                    groupSimilar: true,
                  })
                }
                className="text-xs text-[#8A837A] hover:text-[#3A3735] inline-flex items-center space-x-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>恢复默认</span>
              </button>

              <button
                onClick={onClose}
                className="px-5 py-2 text-xs font-medium text-white bg-[#8A9A86] hover:bg-[#788874] rounded-xl shadow-sm transition-all cursor-pointer"
              >
                完成设置
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

