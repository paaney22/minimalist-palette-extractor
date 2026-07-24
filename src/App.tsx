import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageDropzone } from './components/ImageDropzone';
import { ImageCanvasViewer } from './components/ImageCanvasViewer';
import { ColorSidebar } from './components/ColorSidebar';
import { ExportModal } from './components/ExportModal';
import { SettingsModal } from './components/SettingsModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { Toast } from './components/Toast';
import { ExtractedColor, ExtractionSettings, ColorFormat, PaletteHistoryItem } from './types';
import { SAMPLE_IMAGES, SampleImage } from './data/sampleImages';
import { extractColorsFromImage } from './utils/imageExtractor';

export default function App() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [colors, setColors] = useState<ExtractedColor[]>([]);
  const [pickedColors, setPickedColors] = useState<ExtractedColor[]>([]);
  const [primaryFormat, setPrimaryFormat] = useState<ColorFormat>('HEX');
  const [isExtracting, setIsExtracting] = useState(false);

  // Modals & Drawers state
  const [isSamplesOpen, setIsSamplesOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Settings state
  const [settings, setSettings] = useState<ExtractionSettings>({
    colorCount: 6,
    sampleInterval: 2,
    groupSimilar: true,
  });

  // History state saved in LocalStorage
  const [history, setHistory] = useState<PaletteHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('morandi_palette_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Flag to avoid re-extracting and duplicate history saving when loading from history
  const loadedFromHistoryRef = React.useRef(false);

  // Helper to save or update history without duplicates
  const saveToHistory = (imgUrl: string, extractedColors: ExtractedColor[]) => {
    setHistory((prev) => {
      // If top item has the same image URL, update its colors and timestamp
      if (prev.length > 0 && prev[0].imageUrl === imgUrl) {
        const updated = [...prev];
        updated[0] = {
          ...updated[0],
          timestamp: Date.now(),
          colors: extractedColors,
        };
        localStorage.setItem('morandi_palette_history', JSON.stringify(updated));
        return updated;
      }

      // If image URL exists elsewhere in history, move it to top
      const existingIdx = prev.findIndex((item) => item.imageUrl === imgUrl);
      if (existingIdx !== -1) {
        const item = {
          ...prev[existingIdx],
          timestamp: Date.now(),
          colors: extractedColors,
        };
        const updated = [item, ...prev.filter((_, idx) => idx !== existingIdx)].slice(0, 20);
        localStorage.setItem('morandi_palette_history', JSON.stringify(updated));
        return updated;
      }

      // Otherwise create a new history entry
      const newHistoryItem: PaletteHistoryItem = {
        id: `history-${Date.now()}`,
        timestamp: Date.now(),
        imageUrl: imgUrl,
        colors: extractedColors,
      };
      const updated = [newHistoryItem, ...prev.slice(0, 19)];
      localStorage.setItem('morandi_palette_history', JSON.stringify(updated));
      return updated;
    });
  };

  // Perform extraction on current image
  const handleExtract = useCallback(async () => {
    if (!imageUrl) return;
    setIsExtracting(true);

    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = imageUrl;

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const extracted = await extractColorsFromImage(img, settings);

      // Preserve locked colors if any exist
      let finalColors = extracted;
      setColors((prevColors) => {
        const lockedColors = prevColors.filter((c) => c.isLocked);
        if (lockedColors.length === 0) {
          finalColors = extracted;
          return extracted;
        }

        // Merge locked colors with new extracted ones
        const combined = [...lockedColors];
        for (const newC of extracted) {
          if (combined.length >= settings.colorCount) break;
          combined.push(newC);
        }
        finalColors = combined;
        return combined;
      });

      // Save to history using deduplication helper
      saveToHistory(imageUrl, finalColors);
    } catch (err) {
      console.error('Extraction error:', err);
      showToast('图片加载或提取出错，请重试');
    } finally {
      setIsExtracting(false);
    }
  }, [imageUrl, settings]);

  // Handle Global Clipboard Paste Event (Ctrl+V / Cmd+V)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) {
            const url = URL.createObjectURL(file);
            loadedFromHistoryRef.current = false;
            setImageUrl(url);
            showToast('已成功从剪切板读取图片！按下 Enter 键提取色值');
          }
          break;
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  // Handle Global Keyboard Enter Key to trigger Extraction
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && imageUrl && !isExtracting) {
        // Only trigger if not typing inside an input or textarea
        if (
          document.activeElement?.tagName !== 'INPUT' &&
          document.activeElement?.tagName !== 'TEXTAREA'
        ) {
          e.preventDefault();
          handleExtract();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [imageUrl, isExtracting, handleExtract]);

  // Auto extract on initial image set
  useEffect(() => {
    if (imageUrl) {
      if (loadedFromHistoryRef.current) {
        loadedFromHistoryRef.current = false;
        return;
      }
      handleExtract();
    }
  }, [imageUrl, handleExtract]);

  const handleImageSelected = (url: string) => {
    loadedFromHistoryRef.current = false;
    setImageUrl(url);
    showToast('图片已成功加载！');
  };

  const handleSelectSample = (sample: SampleImage) => {
    loadedFromHistoryRef.current = false;
    setImageUrl(sample.url);
    showToast(`已加载预设图片：${sample.name}`);
  };

  const handlePickColor = (color: ExtractedColor) => {
    setPickedColors((prev) => [color, ...prev]);
    showToast(`精确定位吸取颜色：${color.hex}`);
  };

  const handleToggleLock = (colorId: string) => {
    setColors((prev) =>
      prev.map((c) => (c.id === colorId ? { ...c, isLocked: !c.isLocked } : c))
    );
  };

  const handleDeleteColor = (colorId: string) => {
    setColors((prev) => prev.filter((c) => c.id !== colorId));
  };

  const handleDeletePickedColor = (colorId: string) => {
    setPickedColors((prev) => prev.filter((c) => c.id !== colorId));
  };

  const handleCopyColor = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`已成功复制 ${label} 到剪贴板`);
  };

  const handleSelectHistory = (item: PaletteHistoryItem) => {
    loadedFromHistoryRef.current = true;
    setImageUrl(item.imageUrl);
    setColors(item.colors);
    showToast('已加载历史色彩方案');
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('morandi_palette_history');
    showToast('已清空历史记录');
  };

  return (
    <div className="min-h-screen bg-[#F4F0EA] text-[#3A3735] flex flex-col font-sans selection:bg-[#8A9A86] selection:text-white antialiased">
      {/* Top Navigation */}
      <Header
        onOpenSamples={() => setIsSamplesOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onToggleHistory={() => setIsHistoryOpen(true)}
        hasImage={!!imageUrl}
        historyCount={history.length}
      />

      {/* Main App Canvas + Sidebar Workspace */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden p-3 lg:p-6 gap-4 max-w-[1600px] w-full mx-auto">
        {!imageUrl ? (
          <div className="flex-1 flex items-center justify-center">
            <ImageDropzone
              onImageSelected={handleImageSelected}
              onSelectSample={handleSelectSample}
            />
          </div>
        ) : (
          <>
            {/* Image Stage Area */}
            <ImageCanvasViewer
              imageUrl={imageUrl}
              onExtract={handleExtract}
              onPickColor={handlePickColor}
              onResetImage={() => setImageUrl(null)}
              isExtracting={isExtracting}
            />

            {/* Sidebar Color Cards Preview & Copy Controls */}
            <ColorSidebar
              colors={colors}
              pickedColors={pickedColors}
              primaryFormat={primaryFormat}
              onFormatChange={setPrimaryFormat}
              onCopyColor={handleCopyColor}
              onToggleLock={handleToggleLock}
              onDeleteColor={handleDeleteColor}
              onDeletePickedColor={handleDeletePickedColor}
              onExport={() => setIsExportOpen(true)}
            />
          </>
        )}
      </main>

      {/* Modals & Drawers */}
      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        colors={colors}
        onCopy={handleCopyColor}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={(newS) => setSettings((prev) => ({ ...prev, ...newS }))}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectHistory={handleSelectHistory}
        onClearHistory={handleClearHistory}
      />

      {/* Sample Images Modal */}
      {isSamplesOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-[#F6F4EF] rounded-3xl border border-[#E0D9CD] shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-[#E0D9CD]">
              <h3 className="text-base font-semibold text-[#3A3735] font-serif">
                精选图库预设
              </h3>
              <button
                onClick={() => setIsSamplesOpen(false)}
                className="p-1 rounded-full hover:bg-[#E2DBD0] text-[#7A736B] transition-all cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-[#7A736B]">
              点击任意示范图，体验低饱和图像的主要色系提取与色值预览：
            </p>
            <div className="grid grid-cols-2 gap-3">
              {SAMPLE_IMAGES.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => {
                    handleSelectSample(sample);
                    setIsSamplesOpen(false);
                  }}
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
      )}

      {/* Toast Feedback */}
      <Toast message={toastMessage} />
    </div>
  );
}
