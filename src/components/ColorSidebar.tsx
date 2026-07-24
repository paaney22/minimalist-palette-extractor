import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Copy,
  Check,
  Lock,
  Unlock,
  Code,
  Share2,
  Trash2,
  Sparkles,
  Info,
  Layers,
  ChevronRight,
  Palette,
} from 'lucide-react';
import { ExtractedColor, ColorFormat } from '../types';
import { formatColorString } from '../utils/colorUtils';

interface ColorSidebarProps {
  colors: ExtractedColor[];
  pickedColors: ExtractedColor[];
  primaryFormat: ColorFormat;
  onFormatChange: (format: ColorFormat) => void;
  onCopyColor: (text: string, label: string) => void;
  onToggleLock: (colorId: string) => void;
  onDeleteColor: (colorId: string) => void;
  onDeletePickedColor: (colorId: string) => void;
  onExport: () => void;
}

export const ColorSidebar: React.FC<ColorSidebarProps> = ({
  colors,
  pickedColors,
  primaryFormat,
  onFormatChange,
  onCopyColor,
  onToggleLock,
  onDeleteColor,
  onDeletePickedColor,
  onExport,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string, label: string) => {
    onCopyColor(text, label);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 1500);
  };

  const handleCopyAll = () => {
    const allColorsText = colors
      .map((c) => formatColorString(c, primaryFormat))
      .join(', ');
    onCopyColor(allColorsText, `全部 ${colors.length} 个 ${primaryFormat} 颜色代号`);
  };

  return (
    <aside className="w-full lg:w-[380px] xl:w-[420px] bg-[#F6F4EF] border-l border-[#E0D9CD] flex flex-col h-full shadow-xs shrink-0">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-[#E0D9CD] bg-[#F0ECE3]/80 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#8A9A86]" />
            <h2 className="text-sm font-semibold text-[#3A3735] font-serif">
              主色系预览 & 代码
            </h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[#E2DBD0] text-[#5A534B] font-mono">
              {colors.length} 色
            </span>
          </div>

          {/* Export Code Button */}
          <button
            onClick={onExport}
            className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-[#4A453F] bg-[#E8E3D8] hover:bg-[#DFD9CD] rounded-lg border border-[#D5CEC2] transition-all cursor-pointer"
            title="导出 CSS / Tailwind 代码"
          >
            <Code className="w-3.5 h-3.5 text-[#78848F]" />
            <span>导出</span>
          </button>
        </div>

        {/* Primary Format Switcher Tabs */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center bg-[#E5DFD4] p-1 rounded-xl w-full border border-[#D8D1C4]">
            {(['HEX', 'RGB', 'HSL'] as ColorFormat[]).map((fmt) => (
              <button
                key={fmt}
                onClick={() => onFormatChange(fmt)}
                className={`flex-1 py-1 text-xs font-mono font-medium rounded-lg transition-all cursor-pointer text-center ${
                  primaryFormat === fmt
                    ? 'bg-white text-[#3A3735] shadow-2xs font-semibold'
                    : 'text-[#6E675F] hover:text-[#3A3735]'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>

          {/* Copy All Palette */}
          <button
            onClick={handleCopyAll}
            disabled={colors.length === 0}
            className="px-3 py-1.5 text-xs font-medium bg-[#8A9A86] hover:bg-[#788874] text-white rounded-xl shadow-2xs transition-all cursor-pointer whitespace-nowrap disabled:opacity-40"
            title="一键复制提取出的所有色彩代码"
          >
            复制全部
          </button>
        </div>

        {/* Color Weight Proportion Bar */}
        {colors.length > 0 && (
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-[#7A736B] font-medium">
              <span>色彩分布占比</span>
              <span>100% Palette</span>
            </div>
            <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-[#E0D9CD] shadow-inner">
              {colors.map((c) => (
                <motion.div
                  key={c.id}
                  initial={{ width: 0 }}
                  animate={{ width: `${c.percentage}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  style={{
                    backgroundColor: c.hex,
                  }}
                  title={`${c.name.zh}: ${c.percentage.toFixed(1)}%`}
                  className="h-full hover:opacity-85"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Swatch List Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-[#EADFCF]/50">
        {colors.length === 0 && pickedColors.length === 0 ? (
          <div className="py-12 text-center text-[#8C857B] space-y-2">
            <Palette className="w-10 h-10 mx-auto text-[#C5BEB2]" />
            <p className="text-xs">暂无提取出的色系</p>
            <p className="text-[11px] text-[#A0998E]">
              请在左侧粘贴图片并按下 Enter 键提取
            </p>
          </div>
        ) : (
          <>
            {/* Auto Extracted Colors List */}
            <div className="space-y-2.5 pt-1">
              <AnimatePresence>
                {colors.map((color, idx) => {
                  const isCopied = copiedId === color.id;
                  const formattedVal = formatColorString(color, primaryFormat);

                  return (
                    <motion.div
                      key={color.id}
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, height: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.2 }}
                      className="group relative flex items-center justify-between p-2.5 bg-[#FAF8F5] hover:bg-white rounded-2xl border border-[#E5DFD5] hover:border-[#8A9A86] shadow-2xs hover:shadow-xs transition-all duration-200"
                    >
                      {/* Left: Swatch Box */}
                      <div className="flex items-center space-x-3 min-w-0">
                        <div
                          className="w-12 h-12 rounded-xl shadow-inner border border-black/10 shrink-0 relative flex items-center justify-center transition-transform group-hover:scale-105"
                          style={{ backgroundColor: color.hex }}
                        >
                          {color.isLocked && (
                            <Lock className="w-3.5 h-3.5 text-white drop-shadow-md" />
                          )}
                        </div>

                        {/* Color Details */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center space-x-1.5">
                            <p className="text-xs font-semibold text-[#3A3735] font-serif truncate">
                              {color.name.zh}
                            </p>
                            <span className="text-[10px] text-[#8C857B] font-sans truncate hidden sm:inline">
                              {color.name.en}
                            </span>
                          </div>

                          {/* Format Primary Value */}
                          <p className="text-xs font-mono font-bold text-[#4A453F] mt-0.5">
                            {formattedVal}
                          </p>

                          {/* Alternative Formats (HEX & RGB) */}
                          <div className="flex items-center space-x-2 text-[10px] text-[#8A837A] font-mono mt-0.5">
                            {primaryFormat !== 'HEX' && (
                              <span className="truncate">{color.hex}</span>
                            )}
                            {primaryFormat !== 'RGB' && (
                              <span className="truncate">
                                rgb({color.rgb.r},{color.rgb.g},{color.rgb.b})
                              </span>
                            )}
                            <span className="text-[#C5BEB2]">•</span>
                            <span>{color.percentage.toFixed(1)}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Quick Actions */}
                      <div className="flex items-center space-x-1 shrink-0 ml-2">
                        {/* One Click Copy Button */}
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          onClick={() =>
                            handleCopy(color.id, formattedVal, `${color.name.zh} (${primaryFormat})`)
                          }
                          className={`p-2 rounded-xl text-xs font-medium transition-all cursor-pointer flex items-center space-x-1 ${
                            isCopied
                              ? 'bg-[#8A9A86] text-white shadow-2xs'
                              : 'bg-[#EFECE6] hover:bg-[#8A9A86] hover:text-white text-[#4A453F] border border-[#DCD5C9]'
                          }`}
                          title="点击复制此颜色代码"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span className="text-[10px] font-sans">已复制</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span className="text-[10px] font-sans hidden sm:inline">复制</span>
                            </>
                          )}
                        </motion.button>

                        {/* Lock / Unlock Toggle */}
                        <button
                          onClick={() => onToggleLock(color.id)}
                          className="p-1.5 rounded-lg text-[#8C857B] hover:text-[#3A3735] hover:bg-[#EFECE6] transition-all cursor-pointer"
                          title={color.isLocked ? '解锁色彩' : '锁定色彩（重新提取时不重置）'}
                        >
                          {color.isLocked ? (
                            <Lock className="w-3.5 h-3.5 text-[#C89B8C]" />
                          ) : (
                            <Unlock className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {/* Delete Swatch */}
                        <button
                          onClick={() => onDeleteColor(color.id)}
                          className="p-1.5 rounded-lg text-[#B0A89C] hover:text-[#C86B6B] hover:bg-[#FBEAEA] transition-all cursor-pointer"
                          title="删除色彩"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Manually Picked Custom Colors Section */}
            {pickedColors.length > 0 && (
              <div className="pt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5C554D] flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#C89B8C]" />
                    <span>吸管手动抓取色彩 ({pickedColors.length})</span>
                  </span>
                </div>

                <div className="space-y-2">
                  {pickedColors.map((color) => {
                    const isCopied = copiedId === color.id;
                    const formattedVal = formatColorString(color, primaryFormat);

                    return (
                      <div
                        key={color.id}
                        className="flex items-center justify-between p-2 bg-[#F2EDE4] rounded-xl border border-[#DCD5C9] text-xs"
                      >
                        <div className="flex items-center space-x-2.5">
                          <div
                            className="w-8 h-8 rounded-lg border border-black/10 shrink-0"
                            style={{ backgroundColor: color.hex }}
                          />
                          <div>
                            <p className="font-mono font-bold text-[#3A3735]">
                              {formattedVal}
                            </p>
                            <p className="text-[10px] text-[#7A736B]">
                              {color.name.zh}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() =>
                              handleCopy(color.id, formattedVal, `${color.hex}`)
                            }
                            className="p-1.5 rounded-lg bg-white hover:bg-[#8A9A86] hover:text-white text-[#4A453F] border border-[#D2C9BB] transition-all cursor-pointer"
                            title="复制"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5 text-white" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            onClick={() => onDeletePickedColor(color.id)}
                            className="p-1.5 rounded-lg text-[#A0998E] hover:text-[#C86B6B] transition-all cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Sidebar Footer Hint */}
      <div className="p-3 bg-[#EFECE6] border-t border-[#E0D9CD] text-[11px] text-[#7A736B] flex items-center justify-between">
        <span>支持点击任意面板单项进行精准复制代码</span>
        <span className="font-mono text-[#8A9A86]">Palette Extractor v1.0</span>
      </div>
    </aside>
  );
};
