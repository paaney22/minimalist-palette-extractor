export interface ExtractedColor {
  id: string;
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
  percentage: number; // 0 to 100
  name: { zh: string; en: string };
  isLight: boolean;
  isLocked?: boolean;
}

export interface PaletteHistoryItem {
  id: string;
  timestamp: number;
  imageUrl: string;
  colors: ExtractedColor[];
  name?: string;
}

export type ColorFormat = 'HEX' | 'RGB' | 'HSL';

export interface ExtractionSettings {
  colorCount: number; // 4, 6, 8, 10, 12
  sampleInterval: number; // quality setting: 1 (highest) to 10
  groupSimilar: boolean;
}
