import { Heart } from 'lucide-react';
import Logo from './Logo';
import type { LegalPage } from './Header';

interface FooterProps {
  onOpenLegal: (page: LegalPage) => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-slate-500 leading-relaxed">
              A modern image converter and compressor that runs entirely in your
              browser. Fast, free, and 100% private.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900">Navigation</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#tool" className="text-slate-500 hover:text-brand-600">
                  Converter Tool
                </a>
              </li>
              <li>
                <a href="#guide" className="text-slate-500 hover:text-brand-600">
                  Guide &amp; Article
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900">Pages</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {[
                { k: 'about', l: 'About Us' },
                { k: 'privacy', l: 'Privacy Policy' },
                { k: 'terms', l: 'Terms of Service' },
                { k: 'contact', l: 'Contact' },
              ].map((n) => (
                <li key={n.k}>
                  <button
                    onClick={() => onOpenLegal(n.k as LegalPage)}
                    className="text-slate-500 hover:text-brand-600"
                  >
                    {n.l}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-400">
            &copy; {year} LiteConvert. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-slate-400">
            Built with
            <Heart className="h-3.5 w-3.5 text-brand-500" fill="currentColor" />
            for a faster web
          </p>
        </div>
      </div>
    </footer>
  );
}
