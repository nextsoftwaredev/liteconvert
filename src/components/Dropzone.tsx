import { useCallback, useRef, useState } from 'react';
import { UploadCloud, ImagePlus, FileWarning } from 'lucide-react';
import {
  ACCEPTED_EXTENSIONS,
  isAcceptedImage,
  type QueueItem,
} from '@/lib/imageProcessor';

interface DropzoneProps {
  onFiles: (files: File[]) => void;
  queue: QueueItem[];
}

export default function Dropzone({ onFiles, queue }: DropzoneProps) {
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (list: FileList | null) => {
      if (!list) return;
      const accepted: File[] = [];
      const rej: string[] = [];
      Array.from(list).forEach((f) => {
        if (isAcceptedImage(f)) accepted.push(f);
        else rej.push(f.name);
      });
      setRejected(rej);
      if (accepted.length) onFiles(accepted);
    },
    [onFiles]
  );

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
        }}
        className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
          dragging
            ? 'border-brand-500 bg-brand-50'
            : 'border-slate-300 bg-slate-50/60 hover:border-brand-400 hover:bg-brand-50/50'
        }`}
      >
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl transition ${
            dragging
              ? 'bg-brand-600 text-white'
              : 'bg-white text-brand-600 shadow-soft group-hover:scale-105'
          }`}
        >
          <UploadCloud className="h-8 w-8" />
        </div>
        <p className="mt-4 text-lg font-bold text-slate-900">
          Drag &amp; drop your images here
        </p>
        <p className="mt-1 text-sm text-slate-500">
          or click to select files from your device
        </p>
        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-soft transition group-hover:bg-brand-700">
          <ImagePlus className="h-4 w-4" />
          Select Images
        </span>
        <p className="mt-4 text-xs text-slate-400">
          Supports: {ACCEPTED_EXTENSIONS.map((e) => e.toUpperCase()).join(', ')}{' '}
          · Batch upload supported
        </p>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </div>

      {rejected.length > 0 && (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-700">
          <FileWarning className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            The following files were skipped because they are not supported
            image formats:{' '}
            <strong>{rejected.join(', ')}</strong>
          </span>
        </div>
      )}

      {queue.length > 0 && (
        <p className="mt-3 text-center text-sm text-slate-500">
          {queue.length} {queue.length === 1 ? 'image' : 'images'} in queue
        </p>
      )}
    </div>
  );
}
