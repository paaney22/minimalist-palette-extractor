export interface SampleImage {
  id: string;
  name: string;
  category: string;
  url: string;
}

function svgToBase64(svg: string): string {
  const cleanSvg = svg.trim();
  const base64 = btoa(unescape(encodeURIComponent(cleanSvg)));
  return `data:image/svg+xml;base64,${base64}`;
}

export const SAMPLE_IMAGES: SampleImage[] = [
  {
    id: 'ceramic-still-life',
    name: '经典静物瓶罐',
    category: '陶艺与高雅',
    url: svgToBase64(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#EAE5DE"/>
        <path d="M 180 500 A 200 200 0 0 1 580 500 Z" fill="#D8CFC4" opacity="0.6"/>
        <rect x="220" y="240" width="140" height="260" rx="30" fill="#A89B8E"/>
        <rect x="260" y="190" width="60" height="60" rx="10" fill="#8B9DA3"/>
        <circle cx="330" cy="400" r="120" fill="#C89B8C" opacity="0.95"/>
        <path d="M 460 500 L 460 220 C 460 180, 520 180, 520 220 L 520 500 Z" fill="#5C6360"/>
        <circle cx="560" cy="430" r="50" fill="#A89B8E"/>
        <circle cx="200" cy="200" r="70" fill="#8B9DA3" opacity="0.7"/>
        <text x="400" y="555" font-family="system-ui, sans-serif" font-size="18" font-weight="500" fill="#5C6360" text-anchor="middle" letter-spacing="3">STILL LIFE PALETTE</text>
      </svg>
    `),
  },
  {
    id: 'dusty-desert',
    name: '低饱和雅致大地',
    category: '暖调土色',
    url: svgToBase64(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#F3ECE4"/>
        <circle cx="400" cy="180" r="90" fill="#E2CFC0"/>
        <path d="M 0 350 Q 250 250, 500 380 T 800 320 L 800 600 L 0 600 Z" fill="#D4C3B3"/>
        <path d="M 0 420 Q 300 320, 600 450 T 800 400 L 800 600 L 0 600 Z" fill="#C29B88" opacity="0.9"/>
        <path d="M 0 480 Q 200 410, 450 510 T 800 460 L 800 600 L 0 600 Z" fill="#8C7769"/>
        <path d="M 300 600 C 400 480, 550 520, 800 600 Z" fill="#574A43"/>
        <text x="400" y="560" font-family="system-ui, sans-serif" font-size="18" font-weight="500" fill="#F3ECE4" text-anchor="middle" letter-spacing="3">EARTH AND TERRACOTTA</text>
      </svg>
    `),
  },
  {
    id: 'sage-garden',
    name: '鼠尾草与烟雾绿',
    category: '冷橄榄灰',
    url: svgToBase64(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#E8EBE4"/>
        <circle cx="280" cy="280" r="170" fill="#A8B2A6" opacity="0.8"/>
        <circle cx="500" cy="340" r="140" fill="#718073" opacity="0.85"/>
        <path d="M 280 100 C 400 180, 360 380, 280 500 C 200 380, 160 180, 280 100 Z" fill="#B8AEA3" opacity="0.75"/>
        <path d="M 520 180 C 620 260, 580 420, 520 520 C 460 420, 420 260, 520 180 Z" fill="#424C44" opacity="0.9"/>
        <circle cx="180" cy="420" r="60" fill="#718073"/>
        <text x="400" y="555" font-family="system-ui, sans-serif" font-size="18" font-weight="500" fill="#424C44" text-anchor="middle" letter-spacing="3">SAGE LEAF AND FOG</text>
      </svg>
    `),
  },
  {
    id: 'nordic-twilight',
    name: '北欧暮色黛蓝',
    category: '冷高雅',
    url: svgToBase64(`
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#E7ECF0"/>
        <circle cx="520" cy="180" r="75" fill="#8C7E83" opacity="0.85"/>
        <polygon points="100,500 350,220 600,500" fill="#9BA8B3" opacity="0.7"/>
        <polygon points="250,500 500,180 750,500" fill="#687885"/>
        <path d="M 0 420 Q 350 380, 800 480 L 800 600 L 0 600 Z" fill="#394551"/>
        <text x="400" y="555" font-family="system-ui, sans-serif" font-size="18" font-weight="500" fill="#E7ECF0" text-anchor="middle" letter-spacing="3">TWILIGHT SLATE AND FOG</text>
      </svg>
    `),
  },
];
