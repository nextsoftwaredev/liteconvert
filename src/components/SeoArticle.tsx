import {
  BookOpen,
  ListChecks,
  ShieldCheck,
  Layers,
  Gauge,
  Wifi,
  Trash2,
  Image as ImageIcon,
  type LucideIcon,
} from 'lucide-react';

export default function SeoArticle() {
  return (
    <article id="guide" className="mt-12 scroll-mt-20">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-brand-600" />
          <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            How to Use the Image Converter &amp; Compressor
          </h2>
        </div>

        <div className="mt-5 space-y-4 text-slate-600 leading-relaxed">
          <p>
            <strong className="text-slate-800">LiteConvert</strong> is a free
            tool for converting and compressing images directly in your browser.
            No installation, no account, and no image is ever uploaded to a
            server. Here&rsquo;s how to get the best results.
          </p>

          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <ListChecks className="h-5 w-5 text-brand-600" />
            Quick Start Guide
          </h3>
          <ol className="ml-1 space-y-2">
            <li>
              <strong>1. Add images.</strong> Drag &amp; drop multiple files at
              once into the upload area, or click &ldquo;Select Images.&rdquo;
              Supports JPG, PNG, WEBP, AVIF, and BMP.
            </li>
            <li>
              <strong>2. Choose an output format.</strong> WEBP is the default
              for instant speed and broad compatibility. AVIF produces the
              smallest files with excellent quality. JPG and PNG are also
              available.
            </li>
            <li>
              <strong>3. Adjust quality.</strong> Drag the compression slider
              (10% &ndash; 100%). The default 80% is ideal for most web use.
            </li>
            <li>
              <strong>4. Resize (optional).</strong> Enter a max width/height
              and lock the aspect ratio to prevent distortion.
            </li>
            <li>
              <strong>5. Download.</strong> Save images one by one or download
              everything at once as a ZIP file.
            </li>
          </ol>

          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Layers className="h-5 w-5 text-brand-600" />
            Why AVIF &amp; WEBP Are More Efficient
          </h3>
          <p>
            <strong>AVIF</strong> and <strong>WEBP</strong> are modern image
            formats that use far more advanced compression algorithms than older
            JPEG or PNG files. AVIF can produce file sizes up to 50% smaller
            than JPEG at the same visual quality, while WEBP is typically
            25&ndash;35% smaller. The result: web pages load faster, visitors
            save mobile data, and your server storage shrinks. Modern browsers
            including Chrome, Edge, Firefox, and Safari now fully support both
            formats.
          </p>

          <div className="my-5 grid gap-3 sm:grid-cols-3">
            <InfoTile
              icon={Gauge}
              title="Faster Loading"
              text="Smaller files mean pages load in a flash & save data."
            />
            <InfoTile
              icon={Wifi}
              title="Less Bandwidth"
              text="Reduce transfer size by 50%+ per image."
            />
            <InfoTile
              icon={Trash2}
              title="No Server Needed"
              text="Photos are processed & discarded on your own device."
            />
          </div>

          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <ShieldCheck className="h-5 w-5 text-brand-600" />
            100% Private &amp; Secure
          </h3>
          <p>
            Your privacy is our highest priority. Every conversion, compression,
            and resize operation runs entirely in your browser using standard
            client-side technology. The photos you add are{' '}
            <strong className="text-slate-800">never uploaded</strong> to any
            server, never stored, and never seen by anyone. Once you close the
            page, all data is gone from memory. This makes LiteConvert safe even
            for personal documents or sensitive photos.
          </p>

          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <ImageIcon className="h-5 w-5 text-brand-600" />
            Tips for Choosing a Format
          </h3>
          <p>
            For photos with rich colors, use <strong>AVIF</strong> or{' '}
            <strong>WEBP</strong> at 70&ndash;80% quality. For logos or images
            with transparent areas, choose <strong>PNG</strong> to keep the
            background see-through. For photos shared universally via email or
            documents, <strong>JPG</strong> remains a safe, widely compatible
            choice.
          </p>
        </div>
      </div>
    </article>
  );
}

function InfoTile({
  icon: Icon,
  title,
  text,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <Icon className="h-5 w-5 text-brand-600" />
      <p className="mt-2 text-sm font-bold text-slate-900">{title}</p>
      <p className="mt-0.5 text-xs text-slate-500">{text}</p>
    </div>
  );
}
