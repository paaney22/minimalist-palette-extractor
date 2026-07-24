import React, { useRef, useState, useEffect } from 'react';
import {
  Pipette,
  CornerDownLeft,
  RefreshCw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sparkles,
  Upload,
  Layers,
} from 'lucide-react';
import { rgbToHex, rgbToHsl, getMorandiColorName, isColorLight } from '../utils/colorUtils';
import { ExtractedColor } from '../types';

interface ImageCanvasViewerProps {
  imageUrl: string;
  onExtract: () => void;
  onPickColor: (color: ExtractedColor) => void;
  onResetImage: () => void;
  isExtracting: boolean;
}

export const ImageCanvasViewer: React.FC<ImageCanvasViewerProps> = ({
  imageUrl,
  onExtract,
  onPickColor,
  onResetImage,
  isExtracting,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [eyedropperActive, setEyedropperActive] = useState(true);
  const [hoverColor, setHoverColor] = useState<{
    hex: string;
    rgb: { r: number; g: number; b: number };
    x: number;
    y: number;
    showLoupe: boolean;
  }>({
    hex: '#FFFFFF',
    rgb: { r: 255, g: 255, b: 255 },
    x: 0,
    y: 0,
    showLoupe: false,
  });

  const [zoom, setZoom] = useState(1);

  // Keep a canvas in sync with the image for pixel picking
  useEffect(() => {
    if (!imageUrl) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
      }
    };
  }, [imageUrl]);

  // Handle Mouse Movement over Image for Eyedropper Loupe
  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!eyedropperActive || !imageRef.current || !canvasRef.current) return;

    const img = imageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = img.getBoundingClientRect();
    const xRatio = canvas.width / rect.width;
    const yRatio = canvas.height / rect.height;

    const clickX = (e.clientX - rect.left) * xRatio;
    const clickY = (e.clientY - rect.top) * yRatio;

    const clampedX = Math.max(0, Math.min(canvas.width - 1, Math.floor(clickX)));
    const clampedY = Math.max(0, Math.min(canvas.height - 1, Math.floor(clickY)));

    try {
      const pixel = ctx.getImageData(clampedX, clampedY, 1, 1).data;
      const r = pixel[0];
      const g = pixel[1];
      const b = pixel[2];
      const hex = rgbToHex(r, g, b);

      setHoverColor({
        hex,
        rgb: { r, g, b },
        x: e.clientX,
        y: e.clientY,
        showLoupe: true,
      });
    } catch {
      // Ignore cross-origin canvas security errors
    }
  };

  const handleMouseLeave = () => {
    setHoverColor((prev) => ({ ...prev, showLoupe: false }));
  };

  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!eyedropperActive || !hoverColor.showLoupe) return;

    const { r, g, b } = hoverColor.rgb;
    const hex = hoverColor.hex;
    const hsl = rgbToHsl(r, g, b);
    const name = getMorandiColorName(r, g, b, hsl);
    const isLight = isColorLight(r, g, b);

    const customColor: ExtractedColor = {
      id: `picked-${Date.now()}`,
      hex,
      rgb: { r, g, b },
      hsl,
      percentage: 0,
      name,
      isLight,
    };

    onPickColor(customColor);
  };

  return (
    <div
      ref={containerRef}
      className="relative flex-1 flex flex-col h-full bg-[#EFECE6] overflow-hidden rounded-2xl border border-[#E0D9CD] shadow-sm"
    >
      {/* Hidden processing canvas */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#F6F4EF] border-b border-[#E0D9CD] text-xs">
        <div className="flex items-center space-x-2">
          {/* Main Extract Button */}
          <button
            onClick={onExtract}
            disabled={isExtracting}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#8A9A86] hover:bg-[#788874] active:bg-[#687864] text-white font-medium rounded-xl shadow-sm transition-all cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>提取主要色系</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 bg-black/15 text-white/90 text-[10px] font-mono rounded">
              Enter ↵
            </kbd>
          </button>

          {/* Eyedropper Toggle */}
          <button
            onClick={() => setEyedropperActive(!eyedropperActive)}
            className={`inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl font-medium transition-all cursor-pointer border ${
              eyedropperActive
                ? 'bg-[#C89B8C] text-white border-[#B88B7C] shadow-2xs'
                : 'bg-[#E8E3D8] text-[#5A544E] border-[#DCD5C9] hover:bg-[#DFD9CD]'
            }`}
            title="鼠标悬停图片取色吸管工具"
          >
            <Pipette className="w-3.5 h-3.5" />
            <span>取色吸管 {eyedropperActive ? '已开启' : '已关闭'}</span>
          </button>
        </div>

        {/* Zoom & Reset Controls */}
        <div className="flex items-center space-x-2">
          <div className="inline-flex items-center bg-[#E8E3D8] rounded-xl p-1 border border-[#DCD5C9]">
            <button
              onClick={() => setZoom((z) => Math.max(0.5, z - 0.2))}
              className="p-1 hover:bg-[#DFD9CD] rounded-lg text-[#5A544E] cursor-pointer"
              title="缩小"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[11px] font-mono text-[#4A453F]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))}
              className="p-1 hover:bg-[#DFD9CD] rounded-lg text-[#5A544E] cursor-pointer"
              title="放大"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoom(1)}
              className="p-1 hover:bg-[#DFD9CD] rounded-lg text-[#5A544E] cursor-pointer ml-1"
              title="还原"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={onResetImage}
            className="inline-flex items-center space-x-1 px-3 py-2 bg-[#E8E3D8] hover:bg-[#DFD9CD] text-[#5A544E] font-medium rounded-xl border border-[#DCD5C9] transition-all cursor-pointer"
            title="清空当前图片，重新粘贴/上传"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">换图</span>
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div className="relative flex-1 flex items-center justify-center p-4 overflow-auto min-h-[360px] md:min-h-[480px]">
        {isExtracting && (
          <div className="absolute inset-0 z-20 bg-[#F6F4EF]/75 backdrop-blur-xs flex flex-col items-center justify-center space-y-3">
            <div className="w-10 h-10 border-3 border-[#8A9A86] border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-medium text-[#4A453F] animate-pulse">
              正在分析图像色彩并计算莫兰迪低饱和色系...
            </p>
          </div>
        )}

        <div
          className="transition-transform duration-200 ease-out flex items-center justify-center max-w-full max-h-full"
          style={{ transform: `scale(${zoom})` }}
        >
          <img
            ref={imageRef}
            src={imageUrl}
            alt="Source for extraction"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleImageClick}
            className={`max-w-full max-h-[65vh] object-contain rounded-xl shadow-md border border-[#D5CEC2] transition-all select-none ${
              eyedropperActive ? 'cursor-crosshair' : 'cursor-default'
            }`}
          />
        </div>

        {/* Floating Magnifying Glass Eyedropper Loupe */}
        {hoverColor.showLoupe && eyedropperActive && (
          <div
            className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center space-y-1.5 transition-all duration-75"
            style={{
              left: `${hoverColor.x}px`,
              top: `${hoverColor.y - 45}px`,
            }}
          >
            <div className="w-14 h-14 rounded-full border-2 border-white shadow-xl flex items-center justify-center overflow-hidden bg-white/90 relative">
              <div
                className="w-full h-full rounded-full transition-colors duration-100"
                style={{ backgroundColor: hoverColor.hex }}
              />
              <div className="absolute inset-0 border border-black/20 rounded-full" />
              <div className="absolute w-2 h-2 border border-white rounded-full bg-black/40" />
            </div>

            <div className="px-2.5 py-1 rounded-md bg-[#3A3735]/90 text-white font-mono text-[11px] shadow-md border border-white/20 whitespace-nowrap">
              {hoverColor.hex}
            </div>
          </div>
        )}
      </div>

      {/* Footer Bottom Helper */}
      <div className="px-4 py-2 bg-[#F6F4EF] border-t border-[#E0D9CD] text-[11px] text-[#7A736B] flex items-center justify-between">
        <span>💡 悬停图片查看即时色值，点击图片任意位置可精确抓取像素色值</span>
        <span className="hidden sm:inline font-mono">
          [ Ctrl+V 可随时替换新图 ]
        </span>
      </div>
    </div>
  );
};
