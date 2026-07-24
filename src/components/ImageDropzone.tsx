import React, { useRef, useState } from 'react';
import { Upload, Clipboard, Image as ImageIcon, Sparkles, CornerDownLeft } from 'lucide-react';
import { SAMPLE_IMAGES, SampleImage } from '../data/sampleImages';

interface ImageDropzoneProps {
  onImageSelected: (url: string) => void;
  onSelectSample: (sample: SampleImage) => void;
}

export const ImageDropzone: React.FC<ImageDropzoneProps> = ({
  onImageSelected,
  onSelectSample,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file);
        onImageSelected(url);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file);
        onImageSelected(url);
      }
    }
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-6 lg:p-12 transition-all">
      {/* Primary Paste Dropzone Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`w-full max-w-2xl rounded-2xl border-2 border-dashed p-8 md:p-12 text-center cursor-pointer transition-all duration-300 relative group overflow-hidden ${
          isDragging
            ? 'border-[#8A9A86] bg-[#8A9A86]/10 scale-[1.01]'
            : 'border-[#D8D2C5] hover:border-[#8A9A86] bg-[#F3EFE7]/80 hover:bg-[#F3EFE7] shadow-sm hover:shadow-md'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        {/* Subtle Decorative Background Circles */}
        <div className="absolute -right-12 -bottom-12 w-40 h-40 rounded-full bg-[#C89B8C]/10 blur-2xl pointer-events-none" />
        <div className="absolute -left-12 -top-12 w-40 h-40 rounded-full bg-[#8A9A86]/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center space-y-4">
          {/* Main Icon Badge */}
          <div className="w-16 h-16 rounded-2xl bg-[#E8E3D8] text-[#5C6360] flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform duration-300">
            <Clipboard className="w-8 h-8 text-[#8A9A86]" />
          </div>

          {/* Heading */}
          <div className="space-y-1.5">
            <h2 className="text-xl font-semibold text-[#3A3735] font-serif tracking-tight">
              按 <span className="font-mono text-[#8A9A86] bg-white/80 px-2 py-0.5 rounded-md border border-[#DCD5C9] shadow-2xs">Ctrl + V</span> 粘贴系统剪切板图片
            </h2>
            <p className="text-sm text-[#7A736B]">
              或直接拖拽图片到此区域 / 点击选择本地文件
            </p>
          </div>

          {/* Keyboard Enter Hint Pill */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#E8E2D6] text-[#524C46] text-xs font-medium border border-[#D5CEC0]">
            <CornerDownLeft className="w-3.5 h-3.5 text-[#8A9A86]" />
            <span>粘贴成功后按 <strong className="font-mono text-[#3A3735]">Enter ↵</strong> 即可提取主色系</span>
          </div>

          {/* Upload Button Alternative */}
          <button
            type="button"
            className="mt-2 inline-flex items-center space-x-2 px-4 py-2 text-xs font-medium text-white bg-[#8A9A86] hover:bg-[#788874] active:bg-[#687864] rounded-xl shadow-sm transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>选择本地图片</span>
          </button>
        </div>
      </div>

      {/* Preset Morandi Samples Gallery */}
      <div className="w-full max-w-2xl mt-8 pt-6 border-t border-[#E5DFD5]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#C89B8C]" />
            <h3 className="text-sm font-semibold text-[#4A453F]">
              没有图片？试试预设示范图库：
            </h3>
          </div>
          <span className="text-xs text-[#8A837A]">点击直接加载测试</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SAMPLE_IMAGES.map((sample) => (
            <button
              key={sample.id}
              onClick={() => onSelectSample(sample)}
              className="group flex flex-col items-center p-2 rounded-xl bg-[#F0ECE3] hover:bg-[#E8E2D6] border border-[#DCD5C9] hover:border-[#8A9A86] transition-all cursor-pointer text-left shadow-2xs hover:shadow-sm"
            >
              <div className="w-full h-24 rounded-lg overflow-hidden mb-2 bg-[#E0D9CD] relative">
                <img
                  src={sample.url}
                  alt={sample.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="w-full px-1">
                <p className="text-xs font-medium text-[#3A3735] truncate">
                  {sample.name}
                </p>
                <p className="text-[10px] text-[#8C857B] truncate">
                  {sample.category}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
