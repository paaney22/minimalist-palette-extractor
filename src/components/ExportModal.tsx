import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Code } from 'lucide-react';
import { ExtractedColor } from '../types';
import { generateExportCode } from '../utils/colorUtils';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  colors: ExtractedColor[];
  onCopy: (text: string, label: string) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  colors,
  onCopy,
}) => {
  const [activeTab, setActiveTab] = useState<'css' | 'tailwind' | 'json'>('css');
  const [copied, setCopied] = useState(false);

  const code = generateExportCode(colors, activeTab);

  const handleCopyCode = () => {
    onCopy(code, `${activeTab.toUpperCase()} 色彩配置代码`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="export-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
        >
          <motion.div
            key="export-modal"
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ type: 'spring', damping: 26, stiffness: 340 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#F6F4EF] rounded-3xl border border-[#E0D9CD] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E0D9CD] bg-[#F0ECE3]">
              <div className="flex items-center space-x-2">
                <Code className="w-5 h-5 text-[#8A9A86]" />
                <h3 className="text-base font-semibold text-[#3A3735] font-serif">
                  导出调色板代码
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-[#E2DBD0] text-[#7A736B] transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Format Tabs */}
              <div className="flex bg-[#E5DFD4] p-1 rounded-2xl border border-[#D8D1C4]">
                <button
                  onClick={() => setActiveTab('css')}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                    activeTab === 'css'
                      ? 'bg-white text-[#3A3735] shadow-2xs font-semibold'
                      : 'text-[#6E675F] hover:text-[#3A3735]'
                  }`}
                >
                  <span>CSS 变量 (:root)</span>
                </button>
                <button
                  onClick={() => setActiveTab('tailwind')}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                    activeTab === 'tailwind'
                      ? 'bg-white text-[#3A3735] shadow-2xs font-semibold'
                      : 'text-[#6E675F] hover:text-[#3A3735]'
                  }`}
                >
                  <span>Tailwind Config</span>
                </button>
                <button
                  onClick={() => setActiveTab('json')}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                    activeTab === 'json'
                      ? 'bg-white text-[#3A3735] shadow-2xs font-semibold'
                      : 'text-[#6E675F] hover:text-[#3A3735]'
                  }`}
                >
                  <span>JSON 数据</span>
                </button>
              </div>

              {/* Code View */}
              <div className="relative">
                <pre className="w-full h-56 p-4 bg-[#2D2A28] text-[#EFECE6] font-mono text-xs rounded-2xl overflow-auto border border-black/20 leading-relaxed selection:bg-[#8A9A86]">
                  {code}
                </pre>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-[#E0D9CD] bg-[#F0ECE3] flex items-center justify-between">
              <p className="text-xs text-[#7A736B]">
                已导出 {colors.length} 个提取出的调色板主色
              </p>
              <div className="flex items-center space-x-2">
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-[#5A534B] hover:bg-[#E2DBD0] rounded-xl transition-all cursor-pointer"
                >
                  关闭
                </button>
                <button
                  onClick={handleCopyCode}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 text-xs font-medium text-white bg-[#8A9A86] hover:bg-[#788874] rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? '已复制代码' : '一键复制代码'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

