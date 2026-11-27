import { Gauge, Maximize, Lock, Unlock, Sparkles } from 'lucide-react';
import type { OutputFormat, ResizeOptions } from '@/lib/imageProcessor';

interface OutputSettingsProps {
  format: OutputFormat;
  setFormat: (f: OutputFormat) => void;
  quality: number;
  setQuality: (q: number) => void;
  resize: ResizeOptions;
  setResize: (r: ResizeOptions) => void;
}

interface FormatOption {
  key: OutputFormat;
  label: string;
  badge?: string;
  badgeClass?: string;
  desc: string;
}

const FORMATS: FormatOption[] = [
  {
    key: 'webp',
    label: 'WEBP',
    badge: 'Fast & Light',
    badgeClass: 'bg-emerald-500 text-white',
    desc: 'Instant speed, supported everywhere',
  },
  {
    key: 'avif',
    label: 'AVIF',
    badge: 'Smallest Size',
    badgeClass: 'bg-brand-600 text-white',
    desc: 'Best compression available',
  },
  { key: 'jpg', label: 'JPG', desc: 'Universal format, great for photos' },
  { key: 'png', label: 'PNG', desc: 'Lossless with transparency' },
];

export default function OutputSettings({
  format,
  setFormat,
  quality,
  setQuality,
  resize,
  setResize,
}: OutputSettingsProps) {
  const toggleLock = () =>
    setResize({ ...resize, lockAspect: !resize.lockAspect });

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
      <h2 className="text-lg font-bold text-slate-900">Output Settings</h2>

      <div className="mt-5">
        <p className="mb-2 text-sm font-semibold text-slate-700">
          Output Format
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {FORMATS.map((f) => {
            const active = format === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setFormat(f.key)}
                className={`relative rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500'
                    : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-sm font-bold text-slate-900">
                    {f.label}
                  </span>
                  {f.badge && (
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-semibold leading-tight ${f.badgeClass}`}
                    >
                      {f.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] text-slate-500">{f.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Gauge className="h-4 w-4 text-brand-600" />
            Compression Quality
          </p>
          <span className="rounded-md bg-brand-100 px-2.5 py-0.5 text-sm font-bold text-brand-700">
            {quality}%
          </span>
        </div>
        <input
          type="range"
          min={10}
          max={100}
          step={1}
          value={quality}
          onChange={(e) => setQuality(Number(e.target.value))}
          className="range-brand mt-3"
          disabled={format === 'png'}
        />
        <p className="mt-1 text-xs text-slate-400">
          {format === 'png'
            ? 'PNG uses lossless compression — the slider is disabled.'
            : 'Lower means smaller file size, higher means sharper image.'}
        </p>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-5">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Maximize className="h-4 w-4 text-brand-600" />
            Resize (Optional)
          </p>
          <label className="flex items-center gap-2 text-xs text-slate-500">
            <input
              type="checkbox"
              checked={resize.enabled}
              onChange={(e) =>
                setResize({ ...resize, enabled: e.target.checked })
              }
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            Enable
          </label>
        </div>

        <div
          className={`mt-3 grid gap-3 sm:grid-cols-2 ${
            !resize.enabled ? 'opacity-50 pointer-events-none' : ''
          }`}
        >
          <div>
            <label className="text-xs font-medium text-slate-500">
              Max Width (px)
            </label>
            <input
              type="number"
              min={1}
              value={resize.maxWidth || ''}
              onChange={(e) =>
                setResize({ ...resize, maxWidth: Number(e.target.value) })
              }
              placeholder="e.g. 1920"
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500">
              Max Height (px)
            </label>
            <div className="mt-1 flex items-center gap-2">
              <input
                type="number"
                min={1}
                value={resize.maxHeight || ''}
                onChange={(e) =>
                  setResize({ ...resize, maxHeight: Number(e.target.value) })
                }
                placeholder="e.g. 1080"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              />
              <button
                onClick={toggleLock}
                type="button"
                title={resize.lockAspect ? 'Aspect ratio locked' : 'Free aspect ratio'}
                className={`shrink-0 rounded-lg p-2 transition ${
                  resize.lockAspect
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {resize.lockAspect ? (
                  <Lock className="h-4 w-4" />
                ) : (
                  <Unlock className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
          <Sparkles className="h-3.5 w-3.5" />
          {resize.lockAspect
            ? 'Aspect ratio locked — your image will never be distorted.'
            : 'Free aspect ratio — width and height are independent.'}
        </p>
      </div>
    </div>
  );
}
