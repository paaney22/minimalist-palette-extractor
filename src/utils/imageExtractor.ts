import { ExtractedColor, ExtractionSettings } from '../types';
import { rgbToHex, rgbToHsl, getMorandiColorName, isColorLight } from './colorUtils';

interface ColorBucket {
  r: number;
  g: number;
  b: number;
  count: number;
}

export function extractColorsFromImage(
  img: HTMLImageElement,
  settings: ExtractionSettings
): Promise<ExtractedColor[]> {
  return new Promise((resolve, reject) => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Could not get 2D canvas context'));
        return;
      }

      // Downscale image for fast processing while maintaining color ratio
      const maxDimension = 300;
      let width = img.naturalWidth || img.width || 300;
      let height = img.naturalHeight || img.height || 300;

      if (width > maxDimension || height > maxDimension) {
        if (width > height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);

      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      const pixelCount = width * height;

      // Collect color samples with quantization
      // Step size based on quality setting
      const step = Math.max(1, settings.sampleInterval);
      const buckets: Map<string, ColorBucket> = new Map();
      let totalSampled = 0;

      // Quantization factor (reduce color space to group similar colors, e.g. step of 16 for r,g,b)
      const quantFactor = settings.groupSimilar ? 16 : 8;

      for (let i = 0; i < data.length; i += 4 * step) {
        const alpha = data[i + 3];
        if (alpha < 128) continue; // Skip semi-transparent pixels

        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Quantize
        const qR = Math.floor(r / quantFactor) * quantFactor + Math.floor(quantFactor / 2);
        const qG = Math.floor(g / quantFactor) * quantFactor + Math.floor(quantFactor / 2);
        const qB = Math.floor(b / quantFactor) * quantFactor + Math.floor(quantFactor / 2);

        const key = `${qR},${qG},${qB}`;
        const existing = buckets.get(key);

        if (existing) {
          existing.r += r;
          existing.g += g;
          existing.b += b;
          existing.count += 1;
        } else {
          buckets.set(key, { r, g, b, count: 1 });
        }
        totalSampled++;
      }

      if (totalSampled === 0) {
        resolve([]);
        return;
      }

      // Convert buckets to list and calculate average actual RGB
      const bucketList = Array.from(buckets.values()).map(b => ({
        r: Math.round(b.r / b.count),
        g: Math.round(b.g / b.count),
        b: Math.round(b.b / b.count),
        count: b.count,
      }));

      // Sort by frequency descending
      bucketList.sort((a, b) => b.count - a.count);

      // Filter out colors that are too similar to each other to give a diverse palette
      const selected: typeof bucketList = [];
      const minDistanceSq = settings.groupSimilar ? 30 * 30 : 15 * 15;

      for (const bucket of bucketList) {
        if (selected.length >= settings.colorCount) break;

        let tooClose = false;
        for (const s of selected) {
          const dr = bucket.r - s.r;
          const dg = bucket.g - s.g;
          const db = bucket.b - s.b;
          const distSq = dr * dr + dg * dg + db * db;
          if (distSq < minDistanceSq) {
            // Combine count to keep accurate distribution percentage
            s.count += bucket.count;
            tooClose = true;
            break;
          }
        }

        if (!tooClose) {
          selected.push({ ...bucket });
        }
      }

      // Re-sort selected by count
      selected.sort((a, b) => b.count - a.count);

      // Calculate total count of selected buckets
      const selectedTotalCount = selected.reduce((acc, curr) => acc + curr.count, 0);

      // Format as ExtractedColor objects
      const result: ExtractedColor[] = selected.map((item, idx) => {
        const hex = rgbToHex(item.r, item.g, item.b);
        const hsl = rgbToHsl(item.r, item.g, item.b);
        const name = getMorandiColorName(item.r, item.g, item.b, hsl);
        const isLight = isColorLight(item.r, item.g, item.b);
        const percentage = Math.min(100, Math.max(0.1, (item.count / selectedTotalCount) * 100));

        return {
          id: `color-${idx}-${Date.now()}`,
          hex,
          rgb: { r: item.r, g: item.g, b: item.b },
          hsl,
          percentage,
          name,
          isLight,
        };
      });

      resolve(result);
    } catch (err) {
      reject(err);
    }
  });
}
