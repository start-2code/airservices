import {useEffect} from 'react';
import {
  Briefcase,
  ChevronRight,
  Compass,
  Home,
  Layers,
  Mail,
  MapPin,
  X,
} from 'lucide-react';
import {CONTACT_EMAIL} from '../data/siteContent';

export type MobileTabId = 'top' | 'services' | 'solutions' | 'careers' | 'contact';

interface MobileNavProps {
  activeSection: MobileTabId;
  onSelectSection: (section: MobileTabId) => void;
  isSheetOpen: boolean;
  onCloseSheet: () => void;
  onOpenSheet: () => void;
  onRequestConsultation: () => void;
}

const SHEET_LINKS = [
  {
    id: 'services' as const,
    title: 'Services & Capabilities',
    subtitle: 'Consultancy, project management, software & resourcing',
  },
  {
    id: 'solutions' as const,
    title: 'ATM & Airport Solutions',
    subtitle: 'Civil & military technical integration packages',
  },
  {
    id: 'expertise' as const,
    title: 'International Expertise',
    subtitle: '10+ nationalities · ANSP & CAA domain specialists',
  },
  {
    id: 'careers' as const,
    title: 'Careers & Recruitment',
    subtitle: 'Flexible contract and permanent aviation roles',
  },
  {
    id: 'contact' as const,
    title: 'Surrey Offices & Contact',
    subtitle: 'Wallington & Mitcham, Surrey · Direct email',
  },
];

export function MobileNav({
  activeSection,
  onSelectSection,
  isSheetOpen,
  onCloseSheet,
  onOpenSheet,
  onRequestConsultation,
}: MobileNavProps) {
  useEffect(() => {
    if (!isSheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseSheet();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSheetOpen, onCloseSheet]);

  const scrollTo = (id: string, tab?: MobileTabId) => {
    onCloseSheet();
    if (tab) onSelectSection(tab);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <>
      {/* Fixed Bottom Thumb Bar (Mobile only, 56px = ~6.6% of viewport height) */}
      <nav
        aria-label="Mobile Thumb Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-5 h-14 items-center">
          <button
            type="button"
            onClick={() => scrollTo('top', 'top')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors duration-150 focus-visible:outline-none focus-visible:bg-slate-100 ${
              activeSection === 'top' ? 'text-sky-700 font-semibold' : 'text-slate-600'
            }`}
          >
            <Home className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none mt-1 tracking-tight">Home</span>
          </button>

          <button
            type="button"
            onClick={() => scrollTo('services', 'services')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors duration-150 focus-visible:outline-none focus-visible:bg-slate-100 ${
              activeSection === 'services' ? 'text-sky-700 font-semibold' : 'text-slate-600'
            }`}
          >
            <Layers className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none mt-1 tracking-tight">Services</span>
          </button>

          <button
            type="button"
            onClick={() => scrollTo('solutions', 'solutions')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors duration-150 focus-visible:outline-none focus-visible:bg-slate-100 ${
              activeSection === 'solutions' ? 'text-sky-700 font-semibold' : 'text-slate-600'
            }`}
          >
            <Compass className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none mt-1 tracking-tight">Solutions</span>
          </button>

          <button
            type="button"
            onClick={() => scrollTo('careers', 'careers')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors duration-150 focus-visible:outline-none focus-visible:bg-slate-100 ${
              activeSection === 'careers' ? 'text-sky-700 font-semibold' : 'text-slate-600'
            }`}
          >
            <Briefcase className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none mt-1 tracking-tight">Careers</span>
          </button>

          <button
            type="button"
            onClick={onOpenSheet}
            aria-expanded={isSheetOpen}
            className="flex flex-col items-center justify-center min-h-[44px] text-slate-700 hover:text-sky-700 transition-colors duration-150 focus-visible:outline-none focus-visible:bg-slate-100"
          >
            <Mail className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none mt-1 tracking-tight">Connect</span>
          </button>
        </div>
      </nav>

      {/* Bottom Sheet Navigation & Quick Action Drawer */}
      {isSheetOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex items-end bg-slate-950/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation and quick actions"
          onClick={onCloseSheet}
        >
          <div
            className="w-full bg-white rounded-t-3xl border-t border-slate-200 max-h-[85vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Grab Handle */}
            <div className="pt-3 pb-2 px-5 flex items-center justify-between border-b border-slate-100">
              <div className="w-10" aria-hidden="true" />
              <div className="w-10 h-1.5 bg-slate-300 rounded-full" aria-hidden="true" />
              <button
                type="button"
                onClick={onCloseSheet}
                aria-label="Close navigation drawer"
                className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Interactive Touch Rows */}
            <div className="overflow-y-auto px-4 py-2 divide-y divide-slate-100">
              {SHEET_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    scrollTo(
                      item.id,
                      item.id === 'expertise' ? undefined : item.id
                    )
                  }
                  className="w-full min-h-[60px] py-3 px-2 flex items-center justify-between gap-4 text-left hover:bg-slate-50 active:bg-slate-100 rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {item.subtitle}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>

            {/* Fixed Bottom Action Area */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-3 pb-safe">
              <div className="flex items-center justify-between text-xs text-slate-600 px-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  Wallington &amp; Mitcham, Surrey
                </span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-sky-700 hover:underline min-h-[36px] inline-flex items-center"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  onCloseSheet();
                  onRequestConsultation();
                }}
                className="w-full h-12 rounded-xl bg-slate-900 hover:bg-sky-800 active:scale-[0.98] text-white font-medium text-sm flex items-center justify-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              >
                Request Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
