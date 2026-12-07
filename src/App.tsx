import {useState} from 'react';
import {ArrowRight, Radar} from 'lucide-react';
import {CareersSection} from './components/CareersSection';
import {ContactSection} from './components/ContactSection';
import {ExpertiseSection} from './components/ExpertiseSection';
import {MobileNav, type MobileTabId} from './components/MobileNav';
import {Navbar} from './components/Navbar';
import {ServicesSection} from './components/ServicesSection';
import {SolutionsSection} from './components/SolutionsSection';
import {CONTACT_EMAIL, HERO_IMAGE} from './data/siteContent';

export default function App() {
  const [mobileTab, setMobileTab] = useState<MobileTabId>('top');
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
  const [prefilledTopic, setPrefilledTopic] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const navigateToContact = (topic?: string) => {
    if (topic) setPrefilledTopic(topic);
    setMobileTab('contact');
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onOpenMobileMenu={() => setIsMobileSheetOpen(true)}
        onOpenConsultation={() => navigateToContact()}
      />

      <main className="flex-1 pb-20 md:pb-0">
        {/* Hero Section: Balanced 2-Column Split + Full-Width Proof Strip Below */}
        <section className="bg-white pt-10 pb-12 md:pt-16 md:pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-sky-700 mb-3">
                  UK-Based Aviation Consultancy · Civil &amp; Military ATM
                </p>

                <h1 className="text-3xl sm:text-4xl lg:text-[3.125rem] font-bold tracking-tight text-slate-900 leading-[1.12]">
                  Air Traffic Management and Airport consultancy built for operational precision
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Airservices UK Limited provides specialized consultancy, programme leadership, software engineering, and technical resourcing across the ATM and airport sectors for civil and military users worldwide.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigateToContact()}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-slate-900 hover:bg-sky-800 active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
                  >
                    Request Consultation
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="#services"
                    className="min-h-[48px] inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                  >
                    Explore Services
                  </a>
                </div>
              </div>

              {/* Right Media Column */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[240px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMAGE}
                      alt="Modern UK airport air traffic control tower overlooking runway apron at dawn"
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full lg:h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-800 to-slate-950 text-slate-200">
                      <Radar className="w-10 h-10 text-sky-400 mb-3" aria-hidden="true" />
                      <span className="font-display text-lg font-semibold text-white">
                        Airservices UK Limited
                      </span>
                      <span className="mt-1 text-xs text-slate-400">
                        Air Traffic Management &amp; Airports Consultancy
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Domain Strip Below Hero Split */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="text-xs font-medium text-slate-500">Core Domains</div>
                <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                  ATM &amp; Airport Operations
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Users Served</div>
                <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                  Civil &amp; Military Sectors
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Global Team</div>
                <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900 tabular-nums">
                  10+ Nationalities Represented
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Headquarters</div>
                <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                  Surrey, United Kingdom
                </div>
              </div>
            </div>
          </div>
        </section>

        <ServicesSection onSelectService={(title) => navigateToContact(title)} />
        <SolutionsSection onEnquireSolution={(title) => navigateToContact(title)} />
        <ExpertiseSection />
        <CareersSection />
        <ContactSection prefilledTopic={prefilledTopic} />
      </main>

      {/* Quiet Corporate Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
            <div>
              <div className="font-display text-lg font-bold text-white tracking-tight">
                Airservices UK Limited
              </div>
              <p className="mt-1 text-sm text-slate-400">
                Consultancy, systems engineering, and specialist resourcing for ATM and Airports.
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300"
            >
              <a href="#services" className="hover:text-white transition-colors min-h-[40px] inline-flex items-center">
                Services
              </a>
              <a href="#solutions" className="hover:text-white transition-colors min-h-[40px] inline-flex items-center">
                Solutions
              </a>
              <a href="#expertise" className="hover:text-white transition-colors min-h-[40px] inline-flex items-center">
                Expertise
              </a>
              <a href="#careers" className="hover:text-white transition-colors min-h-[40px] inline-flex items-center">
                Careers
              </a>
              <a href="#contact" className="hover:text-white transition-colors min-h-[40px] inline-flex items-center">
                Contact
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              Registered in England · Sutton Business Centre, Wallington, Surrey SM6 7AH
            </div>
            <div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </footer>

      <MobileNav
        activeSection={mobileTab}
        onSelectSection={setMobileTab}
        isSheetOpen={isMobileSheetOpen}
        onOpenSheet={() => setIsMobileSheetOpen(true)}
        onCloseSheet={() => setIsMobileSheetOpen(false)}
        onRequestConsultation={() => navigateToContact()}
      />
    </div>
  );
}
