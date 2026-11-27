import JSZip from 'jszip';
import type { ProcessedItem } from '@/lib/imageProcessor';

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadAllAsZip(
  items: ProcessedItem[],
  onProgress?: (ratio: number) => void
): Promise<void> {
  if (items.length === 0) return;
  const zip = new JSZip();
  const used = new Set<string>();
  for (const item of items) {
    let name = item.newName;
    let counter = 1;
    while (used.has(name)) {
      const dot = item.newName.lastIndexOf('.');
      name =
        dot > 0
          ? `${item.newName.slice(0, dot)} (${counter})${item.newName.slice(dot)}`
          : `${item.newName} (${counter})`;
      counter++;
    }
    used.add(name);
    zip.file(name, item.blob);
  }
  const blob = await zip.generateAsync(
    { type: 'blob', compression: 'STORE' },
    (meta) => onProgress?.(meta.percent / 100)
  );
  downloadBlob(blob, 'liteconvert-images.zip');
}
