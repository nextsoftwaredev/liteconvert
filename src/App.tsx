import { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles, Image as ImageIcon, ShieldCheck, Zap, Lock } from 'lucide-react';
import Header, { type LegalPage } from '@/components/Header';
import Footer from '@/components/Footer';
import Dropzone from '@/components/Dropzone';
import OutputSettings from '@/components/OutputSettings';
import ResultsList from '@/components/ResultsList';
import SeoArticle from '@/components/SeoArticle';
import AdSlot from '@/components/AdSlot';
import Modal from '@/components/Modal';
import LegalContent from '@/components/LegalContent';
import {
  processImage,
  yieldToMain,
  type OutputFormat,
  type ResizeOptions,
  type ProcessedItem,
  type QueueItem,
  type ProcessOptions,
} from '@/lib/imageProcessor';

const LEGAL_TITLES: Record<LegalPage, string> = {
  about: 'About Us',
  privacy: 'Privacy Policy',
  terms: 'Terms of Service',
  contact: 'Contact',
};

export default function App() {
  const [legalPage, setLegalPage] = useState<LegalPage | null>(null);
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [results, setResults] = useState<ProcessedItem[]>([]);
  const [format, setFormat] = useState<OutputFormat>('webp');
  const [quality, setQuality] = useState(80);
  const [resize, setResize] = useState<ResizeOptions>({
    enabled: false,
    maxWidth: 1920,
    maxHeight: 1080,
    lockAspect: true,
  });

  // Refs mirror state so the processing loop reads fresh values without
  // re-triggering on every settings change.
  const optionsRef = useRef<ProcessOptions>({
    format,
    quality: quality / 100,
    resize,
  });
  useEffect(() => {
    optionsRef.current = { format, quality: quality / 100, resize };
  }, [format, quality, resize]);

  const addFiles = useCallback((files: File[]) => {
    const newItems: QueueItem[] = files.map((f) => ({
      id: crypto.randomUUID(),
      file: f,
      status: 'pending',
    }));
    setQueue((q) => [...q, ...newItems]);
  }, []);

  const clearAll = useCallback(() => {
    results.forEach((r) => {
      URL.revokeObjectURL(r.originalUrl);
      URL.revokeObjectURL(r.newUrl);
    });
    setQueue([]);
    setResults([]);
  }, [results]);

  // Process pending queue items sequentially, yielding to the main thread
  // between files so the UI never freezes on high-resolution photos.
  useEffect(() => {
    let cancelled = false;

    async function run() {
      // Find the next pending item inside the loop so we keep current state.
      // We use a functional updater pattern via a local snapshot.
      let snapshot = queue;
      while (!cancelled) {
        const next = snapshot.find((q) => q.status === 'pending');
        if (!next) break;

        // Mark as processing
        setQueue((q) =>
          q.map((it) =>
            it.id === next.id ? { ...it, status: 'processing' } : it
          )
        );

        try {
          const result = await processImage(next.file, optionsRef.current);
          if (cancelled) break;
          setQueue((q) =>
            q.map((it) =>
              it.id === next.id ? { ...it, status: 'done', result } : it
            )
          );
          setResults((r) => [...r, result]);
        } catch (err) {
          if (cancelled) break;
          setQueue((q) =>
            q.map((it) =>
              it.id === next.id
                ? {
                    ...it,
                    status: 'error',
                    error:
                      err instanceof Error
                        ? err.message
                        : 'Failed to process this image.',
                  }
                : it
            )
          );
        }

        // Yield briefly to the main thread so the UI stays responsive.
        await yieldToMain();
        // Re-read latest queue state for the next iteration.
        snapshot = await new Promise<typeof queue>((resolve) => {
          setQueue((q) => {
            resolve(q);
            return q;
          });
        });
      }
    }

    if (queue.some((q) => q.status === 'pending')) {
      run();
    }

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue.length]);

  // Revoke object URLs on unmount
  useEffect(() => {
    return () => {
      results.forEach((r) => {
        URL.revokeObjectURL(r.originalUrl);
        URL.revokeObjectURL(r.newUrl);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div id="top" className="min-h-screen bg-slate-50">
      <Header onOpenLegal={setLegalPage} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        {/* Hero */}
        <section id="tool" className="scroll-mt-24">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              <Sparkles className="h-3.5 w-3.5" />
              100% Processed in Your Browser · No Server
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Image Converter &amp; Compressor
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-slate-500">
              Convert and compress images to modern AVIF, WEBP, JPG, or PNG
              formats. Fast, free, and your photos never leave your device.
            </p>

            {/* Trust badge */}
            <div className="mx-auto mt-4 flex max-w-2xl items-center justify-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left">
              <Lock className="h-5 w-5 shrink-0 text-emerald-600" />
              <p className="text-sm text-emerald-800">
                <strong className="font-bold">
                  100% Private &amp; Fast
                </strong>{' '}
                — All conversions run locally in your browser using your own
                device. Your photos are never uploaded to any server.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" /> Private &amp;
                Secure
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-brand-600" /> Lightning Fast
              </span>
              <span className="flex items-center gap-1.5">
                <ImageIcon className="h-4 w-4 text-brand-600" /> Batch Upload
              </span>
            </div>
          </div>

          <div className="mx-auto mt-8 max-w-3xl">
            <Dropzone onFiles={addFiles} queue={queue} />
          </div>

          <div className="mx-auto mt-6 max-w-3xl">
            <OutputSettings
              format={format}
              setFormat={setFormat}
              quality={quality}
              setQuality={setQuality}
              resize={resize}
              setResize={setResize}
            />
          </div>
        </section>

        <ResultsList queue={queue} results={results} onClear={clearAll} />

        {/* PASTE IN-CONTENT AD CODE HERE - 728x90 */}
        <div className="mt-8">
          <AdSlot
            label="In-Content Banner"
            width={728}
            height={90}
            variant="leaderboard"
          />
        </div>

        <SeoArticle />

        {/* PASTE BOTTOM/SIDEBAR AD CODE HERE - 300x250 */}
        <div className="mt-8">
          <AdSlot
            label="Bottom Banner"
            width={300}
            height={250}
            variant="rectangle"
          />
        </div>
      </main>

      <Footer onOpenLegal={setLegalPage} />

      <Modal
        open={legalPage !== null}
        title={legalPage ? LEGAL_TITLES[legalPage] : ''}
        onClose={() => setLegalPage(null)}
      >
        {legalPage && <LegalContent page={legalPage} />}
      </Modal>
    </div>
  );
}
