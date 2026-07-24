import { ExtractedColor, ColorFormat } from '../types';

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (c: number) => {
    const hex = Math.max(0, Math.min(255, Math.round(c))).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  let cleanHex = hex.replace('#', '');
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split('').map(c => c + c).join('');
  }
  const num = parseInt(cleanHex, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;

  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rNorm:
        h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0);
        break;
      case gNorm:
        h = (bNorm - rNorm) / d + 2;
        break;
      case bNorm:
        h = (rNorm - gNorm) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function formatColorString(color: ExtractedColor, format: ColorFormat): string {
  switch (format) {
    case 'HEX':
      return color.hex;
    case 'RGB':
      return `rgb(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})`;
    case 'HSL':
      return `hsl(${color.hsl.h}, ${color.hsl.s}%, ${color.hsl.l}%)`;
    default:
      return color.hex;
  }
}

export function isColorLight(r: number, g: number, b: number): boolean {
  // Relative luminance calculation according to WCAG 2.0
  const a = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  const luminance = a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  return luminance > 0.45;
}

// Map RGB/HSL to Morandi/Muted Tone Names in Chinese & English
export function getMorandiColorName(
  r: number,
  g: number,
  b: number,
  hsl: { h: number; s: number; l: number }
): { zh: string; en: string } {
  const { h, s, l } = hsl;

  // Very light / white tones
  if (l > 88) {
    if (s < 15) return { zh: '燕麦纸白', en: 'Oatmeal Paper White' };
    return { zh: '奶油米灰', en: 'Cream Beige' };
  }

  // Very dark tones
  if (l < 18) {
    if (s < 15) return { zh: '熏烟暗灰', en: 'Smoked Charcoal' };
    return { zh: '沉木暗色', en: 'Dark Ebony' };
  }

  // Grays (low saturation)
  if (s < 12) {
    if (l > 65) return { zh: '暖暖石灰', en: 'Warm Pebble Gray' };
    if (l > 40) return { zh: '雅致中灰', en: 'Neutral Gray' };
    return { zh: '玄武沉灰', en: 'Deep Slate Gray' };
  }

  // Hue based estimation
  if (h >= 345 || h < 15) {
    // Red / Pink
    if (s < 35) return { zh: '豆沙灰粉', en: 'Dusty Rose' };
    return { zh: '干燥玫瑰粉', en: 'Muted Crimson' };
  } else if (h >= 15 && h < 40) {
    // Orange / Terracotta / Warm Taupe
    if (s < 35) return { zh: '陶土裸粉', en: 'Terracotta Flesh' };
    return { zh: '暖赭咖色', en: 'Warm Taupe' };
  } else if (h >= 40 && h < 65) {
    // Yellow / Cream / Beige
    if (s < 35) return { zh: '暖杏米黄', en: 'Soft Apricot Beige' };
    return { zh: '芥末淡黄', en: 'Muted Ochre' };
  } else if (h >= 65 && h < 160) {
    // Green / Olive / Sage
    if (s < 35) return { zh: '鼠尾草灰绿', en: 'Muted Sage Green' };
    return { zh: '橄榄苔绿', en: 'Olive Moss' };
  } else if (h >= 160 && h < 210) {
    // Cyan / Teal / Fog Blue
    if (s < 35) return { zh: '雾气淡青', en: 'Muted Teal Fog' };
    return { zh: '灰松石青', en: 'Dusty Turquoise' };
  } else if (h >= 210 && h < 260) {
    // Blue / Slate Blue
    if (s < 35) return { zh: '牛仔灰蓝', en: 'Slate Dusty Blue' };
    return { zh: '静谧石蓝', en: 'Serene Slate Blue' };
  } else if (h >= 260 && h < 320) {
    // Purple / Mauve
    if (s < 35) return { zh: '香芋灰紫', en: 'Dusty Mauve' };
    return { zh: '暮色黛紫', en: 'Muted Iris Purple' };
  } else {
    // Magenta / Rose
    return { zh: '暖梅灰红', en: 'Dusty Berry' };
  }
}

export function generateExportCode(
  colors: ExtractedColor[],
  type: 'css' | 'tailwind' | 'json'
): string {
  if (type === 'css') {
    const lines = colors.map(
      (c, idx) => `  --color-${idx + 1}: ${c.hex}; /* ${c.name.zh} - ${c.name.en} */`
    );
    return `:root {\n${lines.join('\n')}\n}`;
  }

  if (type === 'tailwind') {
    const colorObj: Record<string, string> = {};
    colors.forEach((c, idx) => {
      colorObj[`color-${idx + 1}`] = c.hex;
    });
    return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: ${JSON.stringify(colorObj, null, 8)}\n    }\n  }\n};`;
  }

  if (type === 'json') {
    const data = colors.map((c, idx) => ({
      index: idx + 1,
      hex: c.hex,
      rgb: `rgb(${c.rgb.r}, ${c.rgb.g}, ${c.rgb.b})`,
      hsl: `hsl(${c.hsl.h}, ${c.hsl.s}%, ${c.hsl.l}%)`,
      name_zh: c.name.zh,
      name_en: c.name.en,
      percentage: `${c.percentage.toFixed(1)}%`,
    }));
    return JSON.stringify(data, null, 2);
  }

  return '';
}
