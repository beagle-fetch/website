import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Technology', href: '#ecosystem' },
  { label: 'Beagle Fetch', href: '#fetch' },
  { label: 'Case Studies', href: '#proof' },
  { label: 'Hardware', href: '#hardware' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#272936] bg-black/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Single clean brand mark + wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-[17px] font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <img
            src="/assets/aistudio/beagle-head-mark.png"
            alt="Beagle Networks"
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-[2px] object-contain shrink-0"
          />
          <span>
            Beagle <span className="font-semibold text-[#b4b6c4]">Networks</span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#b4b6c4] transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden min-h-[40px] items-center justify-center rounded-[2px] bg-[#e50914] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#c80812] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Plan a Deployment
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#272936] text-[#b4b6c4] transition-colors hover:border-[#3b3e52] hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#272936] bg-[#0b0b0e] px-6 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#272936]/60 text-sm font-medium text-[#b4b6c4] transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-[2px] bg-[#e50914] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#c80812]"
            >
              Plan a Deployment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
