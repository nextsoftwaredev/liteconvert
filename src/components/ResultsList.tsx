import { useState } from 'react';
import {
  Download,
  Package,
  Loader2,
  TrendingDown,
  AlertCircle,
  Trash2,
  FileImage,
} from 'lucide-react';
import type { ProcessedItem, QueueItem } from '@/lib/imageProcessor';
import { formatBytes } from '@/lib/imageProcessor';
import { downloadBlob, downloadAllAsZip } from '@/lib/download';

interface ResultsListProps {
  queue: QueueItem[];
  results: ProcessedItem[];
  onClear: () => void;
}

export default function ResultsList({
  queue,
  results,
  onClear,
}: ResultsListProps) {
  const [zipping, setZipping] = useState(false);
  const [zipProgress, setZipProgress] = useState(0);

  if (queue.length === 0) return null;

  const doneCount = results.length;
  const processingCount = queue.filter((q) => q.status === 'processing').length;
  const pendingCount = queue.filter((q) => q.status === 'pending').length;
  const errorCount = queue.filter((q) => q.status === 'error').length;

  const totalOriginal = results.reduce((s, r) => s + r.originalSize, 0);
  const totalNew = results.reduce((s, r) => s + r.newSize, 0);
  const totalSavings =
    totalOriginal > 0
      ? Math.max(0, Math.round((1 - totalNew / totalOriginal) * 100))
      : 0;

  const handleZip = async () => {
    if (results.length === 0) return;
    setZipping(true);
    setZipProgress(0);
    try {
      await downloadAllAsZip(results, (r) => setZipProgress(r));
    } finally {
      setZipping(false);
    }
  };

  return (
    <section id="results" className="mt-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Conversion Results
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              {doneCount > 0 && (
                <>
                  {doneCount} done · Total savings{' '}
                  <span className="font-semibold text-emerald-600">
                    {totalSavings}%
                  </span>{' '}
                  ({formatBytes(totalOriginal)} → {formatBytes(totalNew)})
                </>
              )}
              {doneCount === 0 && processingCount + pendingCount > 0 && (
                <span className="flex items-center gap-1.5">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-600" />
                  Processing {processingCount + pendingCount}{' '}
                  {processingCount + pendingCount === 1 ? 'image' : 'images'}...
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {results.length > 0 && (
              <button
                onClick={handleZip}
                disabled={zipping}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-700 disabled:opacity-60"
              >
                {zipping ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Zipping {Math.round(zipProgress * 100)}%
                  </>
                ) : (
                  <>
                    <Package className="h-4 w-4" />
                    Download All (ZIP)
                  </>
                )}
              </button>
            )}
            <button
              onClick={onClear}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <Trash2 className="h-4 w-4" />
              Clear
            </button>
          </div>
        </div>

        {errorCount > 0 && (
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {errorCount} {errorCount === 1 ? 'image' : 'images'} failed to
              process. The format may not be supported or the file may be
              corrupted.
            </span>
          </div>
        )}

        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {queue.map((item) => (
            <ResultCard key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ResultCard({ item }: { item: QueueItem }) {
  if (item.status === 'pending' || item.status === 'processing') {
    return (
      <li className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3">
        <div className="skeleton h-14 w-14 shrink-0 rounded-lg" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-3.5 w-3/4 rounded" />
          <div className="skeleton h-3 w-1/2 rounded" />
        </div>
        <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
      </li>
    );
  }

  if (item.status === 'error') {
    return (
      <li className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-500">
          <AlertCircle className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <p className="truncate text-sm font-semibold text-slate-800">
            {item.file.name}
          </p>
          <p className="text-xs text-red-600">
            {item.error ?? 'Failed to process this image'}
          </p>
        </div>
      </li>
    );
  }

  const r = item.result!;
  return (
    <li className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:shadow-card animate-fade-up">
      <a
        href={r.newUrl}
        target="_blank"
        rel="noreferrer"
        className="shrink-0"
        title="View result"
      >
        <img
          src={r.newUrl}
          alt={r.newName}
          className="h-14 w-14 rounded-lg border border-slate-100 object-cover"
          loading="lazy"
        />
      </a>
      <div className="min-w-0 flex-1">
        <p
          className="truncate text-sm font-semibold text-slate-900"
          title={r.newName}
        >
          {r.newName}
        </p>
        <p
          className="mt-0.5 truncate text-xs text-slate-400"
          title={r.originalName}
        >
          from {r.originalName}
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-500">
            {formatBytes(r.originalSize)}
          </span>
          <span className="text-slate-300">&rarr;</span>
          <span className="rounded bg-brand-50 px-1.5 py-0.5 font-semibold text-brand-700">
            {formatBytes(r.newSize)}
          </span>
          <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-600">
            <TrendingDown className="h-3 w-3" />
            -{r.savings}%
          </span>
          {r.format === 'avif' && (
            <span className="inline-flex items-center gap-0.5 rounded bg-brand-50 px-1.5 py-0.5 font-medium text-brand-600">
              <FileImage className="h-3 w-3" />
              AVIF
            </span>
          )}
        </div>
      </div>
      <button
        onClick={() => downloadBlob(r.blob, r.newName)}
        className="shrink-0 rounded-lg bg-brand-600 p-2 text-white transition hover:bg-brand-700"
        title="Download"
        aria-label={`Download ${r.newName}`}
      >
        <Download className="h-4 w-4" />
      </button>
    </li>
  );
}
