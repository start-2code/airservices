import {Menu} from 'lucide-react';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  onOpenConsultation: () => void;
}

const NAV_LINKS = [
  {label: 'Services', href: '#services'},
  {label: 'Solutions', href: '#solutions'},
  {label: 'Expertise', href: '#expertise'},
  {label: 'Careers', href: '#careers'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar({onOpenMobileMenu, onOpenConsultation}: NavbarProps) {
  return (
    <header className="relative md:sticky md:top-0 z-30 bg-white/95 md:backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-sm"
        >
          Airservices UK
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 text-slate-600 hover:text-slate-900 border-b-2 border-transparent hover:border-sky-700 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden md:inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-sky-800 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
          >
            Request Consultation
          </button>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 text-slate-800 hover:text-sky-700 hover:bg-slate-100 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
