import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ImageIcon } from 'lucide-react';
import { SAMPLE_IMAGES, SampleImage } from '../data/sampleImages';

interface SamplesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSample: (sample: SampleImage) => void;
}

export const SamplesModal: React.FC<SamplesModalProps> = ({
  isOpen,
  onClose,
  onSelectSample,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="samples-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
        >
          <motion.div
            key="samples-modal-content"
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ type: 'spring', damping: 26, stiffness: 340 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#F6F4EF] rounded-3xl border border-[#E0D9CD] shadow-2xl p-6 space-y-4 overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center pb-3 border-b border-[#E0D9CD]">
              <div className="flex items-center space-x-2">
                <ImageIcon className="w-5 h-5 text-[#8A9A86]" />
                <h3 className="text-base font-semibold text-[#3A3735] font-serif">
                  精选图库预设
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-[#E2DBD0] text-[#7A736B] transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#7A736B]">
              点击任意示范图，体验低饱和图像的主要色系提取与色值预览：
            </p>

            {/* Grid */}
            <div className="grid grid-cols-2 gap-3">
              {SAMPLE_IMAGES.map((sample, idx) => (
                <motion.button
                  key={sample.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.2 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onSelectSample(sample);
                    onClose();
                  }}
                  className="group flex flex-col items-center p-2.5 rounded-2xl bg-[#F0ECE3] hover:bg-[#E8E2D6] border border-[#DCD5C9] hover:border-[#8A9A86] transition-all cursor-pointer text-left shadow-2xs hover:shadow-sm"
                >
                  <div className="w-full h-24 rounded-xl overflow-hidden mb-2 bg-[#E0D9CD] relative">
                    <img
                      src={sample.url}
                      alt={sample.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="w-full px-1">
                    <p className="text-xs font-semibold text-[#3A3735] truncate">
                      {sample.name}
                    </p>
                    <p className="text-[10px] text-[#8C857B] truncate mt-0.5">
                      {sample.category}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
