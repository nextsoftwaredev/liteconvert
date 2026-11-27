import { encode as encodeAvif } from '@jsquash/avif';

export type OutputFormat = 'avif' | 'webp' | 'jpg' | 'png';

export interface ResizeOptions {
  enabled: boolean;
  maxWidth: number;
  maxHeight: number;
  lockAspect: boolean;
}

export interface ProcessOptions {
  format: OutputFormat;
  quality: number; // 0.1 - 1.0
  resize: ResizeOptions;
}

export interface ProcessedItem {
  id: string;
  originalName: string;
  originalSize: number;
  originalUrl: string;
  originalWidth: number;
  originalHeight: number;
  newName: string;
  blob: Blob;
  newSize: number;
  newUrl: string;
  newWidth: number;
  newHeight: number;
  format: OutputFormat;
  savings: number; // percentage 0-100
}

export interface QueueItem {
  id: string;
  file: File;
  status: 'pending' | 'processing' | 'done' | 'error';
  error?: string;
  result?: ProcessedItem;
}

export const ACCEPTED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif', 'bmp'];

export function isAcceptedImage(file: File): boolean {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  return ACCEPTED_EXTENSIONS.includes(ext) || file.type.startsWith('image/');
}

export function stripExtension(name: string): string {
  const idx = name.lastIndexOf('.');
  return idx > 0 ? name.slice(0, idx) : name;
}

/** Yield briefly to the main thread so the UI never freezes. */
export function yieldToMain(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function computeResize(
  w: number,
  h: number,
  resize: ResizeOptions
): { w: number; h: number } {
  if (!resize.enabled) return { w, h };
  let { maxWidth, maxHeight } = resize;
  if (!maxWidth || maxWidth <= 0) maxWidth = w;
  if (!maxHeight || maxHeight <= 0) maxHeight = h;
  if (w <= maxWidth && h <= maxHeight) return { w, h };
  if (resize.lockAspect) {
    const ratio = Math.min(maxWidth / w, maxHeight / h);
    return { w: Math.round(w * ratio), h: Math.round(h * ratio) };
  }
  return {
    w: Math.min(w, maxWidth),
    h: Math.min(h, maxHeight),
  };
}

function loadBitmap(file: File): Promise<ImageBitmap | HTMLImageElement> {
  if ('createImageBitmap' in window) {
    return createImageBitmap(file).catch(() => loadHtmlImage(file));
  }
  return loadHtmlImage(file);
}

function loadHtmlImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not load this image. The file may be corrupted.'));
    };
    img.src = url;
  });
}

const NATIVE_FORMAT_MIME: Record<Exclude<OutputFormat, 'avif'>, string> = {
  webp: 'image/webp',
  jpg: 'image/jpeg',
  png: 'image/png',
};

/** Encode to AVIF via @jsquash/avif (WASM) — works in every modern browser. */
async function encodeToAvif(
  canvas: HTMLCanvasElement,
  quality: number // 0.1 - 1.0
): Promise<Blob> {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not supported in this browser.');
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  // jsquash quality is 0-100 (higher = better quality)
  const avifQuality = Math.min(100, Math.max(1, Math.round(quality * 100)));
  const buffer = await encodeAvif(imageData, { quality: avifQuality });
  return new Blob([buffer], { type: 'image/avif' });
}

/** Native canvas.toBlob wrapped in a strict Promise with error handling. */
function canvasToBlob(
  canvas: HTMLCanvasElement,
  mime: string,
  quality?: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob(
        (b) => {
          if (b) resolve(b);
          else reject(new Error('Failed to encode the image in this format.'));
        },
        mime,
        quality
      );
    } catch (err) {
      reject(
        err instanceof Error
          ? err
          : new Error('Failed to encode the image in this format.')
      );
    }
  });
}

export async function processImage(
  file: File,
  options: ProcessOptions
): Promise<ProcessedItem> {
  let bitmap: ImageBitmap | HTMLImageElement | null = null;
  try {
    bitmap = await loadBitmap(file);
    await yieldToMain();

    const originalWidth = bitmap.width;
    const originalHeight = bitmap.height;
    const { w, h } = computeResize(originalWidth, originalHeight, options.resize);

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas is not supported in this browser.');

    // For JPG, fill white background to preserve transparency as white.
    if (options.format === 'jpg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
    }
    ctx.drawImage(bitmap as CanvasImageSource, 0, 0, w, h);
    await yieldToMain();

    let blob: Blob;
    if (options.format === 'avif') {
      blob = await encodeToAvif(canvas, options.quality);
    } else {
      const mime = NATIVE_FORMAT_MIME[options.format];
      const quality = options.format === 'png' ? undefined : options.quality;
      blob = await canvasToBlob(canvas, mime, quality);
    }

    const ext = options.format;
    const newName = `${stripExtension(file.name)}.${ext}`;
    const originalUrl = URL.createObjectURL(file);
    const newUrl = URL.createObjectURL(blob);

    const savings =
      file.size > 0 ? Math.max(0, Math.round((1 - blob.size / file.size) * 100)) : 0;

    return {
      id: crypto.randomUUID(),
      originalName: file.name,
      originalSize: file.size,
      originalUrl,
      originalWidth,
      originalHeight,
      newName,
      blob,
      newSize: blob.size,
      newUrl,
      newWidth: w,
      newHeight: h,
      format: options.format,
      savings,
    };
  } finally {
    if (bitmap instanceof ImageBitmap) bitmap.close?.();
  }
}

export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}
