import React from 'react';
import { Palette, Sparkles, Command, Sliders, Image as ImageIcon, History } from 'lucide-react';

interface HeaderProps {
  onOpenSamples: () => void;
  onOpenSettings: () => void;
  onToggleHistory: () => void;
  hasImage: boolean;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSamples,
  onOpenSettings,
  onToggleHistory,
  hasImage,
  historyCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#F6F4EF]/90 backdrop-blur-md border-b border-[#E5DFD5] px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#8A9A86] text-white flex items-center justify-center shadow-sm">
            <Palette className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-semibold tracking-wide text-[#3A3735] font-serif">
                极简色彩提取器
              </h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#E8E3D9] text-[#6B635B] border border-[#DCD5C9]">
                Color Palette
              </span>
            </div>
            <p className="text-xs text-[#7A736B] hidden sm:block">
              图像色彩智能提取 · 剪切板一键粘贴 · HEX/RGB 速复制
            </p>
          </div>
        </div>

        {/* Shortcuts / Quick instructions */}
        <div className="hidden md:flex items-center space-x-2 text-xs text-[#6B635B] bg-[#EFECE6] px-3 py-1.5 rounded-lg border border-[#E0D9CD]">
          <span className="flex items-center space-x-1 font-mono text-[11px]">
            <kbd className="px-1.5 py-0.5 bg-white rounded border border-[#D5CEC2] text-[#4A453F] shadow-2xs font-sans">
              Ctrl + V
            </kbd>
            <span>粘贴图片</span>
          </span>
          <span className="text-[#C5BEB2]">•</span>
          <span className="flex items-center space-x-1 font-mono text-[11px]">
            <kbd className="px-1.5 py-0.5 bg-white rounded border border-[#D5CEC2] text-[#4A453F] shadow-2xs font-sans">
              Enter ↵
            </kbd>
            <span>提取色值</span>
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenSamples}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium text-[#4A453F] bg-[#EFECE6] hover:bg-[#E7E2D8] active:bg-[#DFD9CD] rounded-lg border border-[#DCD5C9] transition-all cursor-pointer shadow-2xs"
            title="预设示例图片"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#8A9A86]" />
            <span>示例图库</span>
          </button>

          <button
            onClick={onOpenSettings}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium text-[#4A453F] bg-[#EFECE6] hover:bg-[#E7E2D8] active:bg-[#DFD9CD] rounded-lg border border-[#DCD5C9] transition-all cursor-pointer shadow-2xs"
            title="提取参数设置"
          >
            <Sliders className="w-3.5 h-3.5 text-[#78848F]" />
            <span className="hidden sm:inline">参数</span>
          </button>

          <button
            onClick={onToggleHistory}
            className="relative inline-flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium text-[#4A453F] bg-[#EFECE6] hover:bg-[#E7E2D8] active:bg-[#DFD9CD] rounded-lg border border-[#DCD5C9] transition-all cursor-pointer shadow-2xs"
            title="提取历史"
          >
            <History className="w-3.5 h-3.5 text-[#C89B8C]" />
            <span className="hidden sm:inline">历史</span>
            {historyCount > 0 && (
              <span className="ml-1 inline-flex items-center justify-center px-1.5 py-0.2 text-[10px] font-bold bg-[#8A9A86] text-white rounded-full">
                {historyCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
