import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import AdSlot from './AdSlot';
import Logo from './Logo';

export type LegalPage = 'about' | 'privacy' | 'terms' | 'contact';

interface HeaderProps {
  onOpenLegal: (page: LegalPage) => void;
}

const NAV: { key: LegalPage; label: string }[] = [
  { key: 'about', label: 'About Us' },
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'terms', label: 'Terms of Service' },
  { key: 'contact', label: 'Contact' },
];

export default function Header({ onOpenLegal }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <a href="#top" aria-label="LiteConvert home">
            <Logo />
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <button
                key={n.key}
                onClick={() => onOpenLegal(n.key)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-brand-700"
              >
                {n.label}
              </button>
            ))}
          </nav>

          <button
            className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="md:hidden pb-3 grid gap-1">
            {NAV.map((n) => (
              <button
                key={n.key}
                onClick={() => {
                  onOpenLegal(n.key);
                  setMobileOpen(false);
                }}
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-brand-700"
              >
                {n.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      {/* PASTE HEADER AD CODE HERE - 728x90 */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-3 pt-2">
        <AdSlot
          label="Header Banner"
          width={728}
          height={90}
          variant="leaderboard"
        />
      </div>
    </header>
  );
}
