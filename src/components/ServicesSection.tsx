import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {SERVICES} from '../data/siteContent';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<string>(SERVICES[0].number);

  return (
    <section id="services" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs font-medium text-sky-700 tracking-wide mb-2">
              Core Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Five integrated disciplines across ATM and airport delivery
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              From initial operational analysis and programme governance through bespoke software integration and specialist resourcing, Airservices UK delivers cost-efficient, future-oriented outcomes.
            </p>
            <div className="mt-6 pt-6 border-t border-slate-200 text-sm text-slate-600 space-y-2">
              <div className="flex items-center justify-between">
                <span>Primary Sectors</span>
                <span className="font-medium text-slate-900">Civil &amp; Military</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Client Base</span>
                <span className="font-medium text-slate-900">ANSPs, CAAs &amp; Airports</span>
              </div>
            </div>
          </div>

          {/* Right Numbered Service Accordion / Expandable List */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200">
            {SERVICES.map((service) => {
              const isExpanded = expandedIndex === service.number;
              return (
                <div key={service.number} className="p-5 sm:p-7">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedIndex(isExpanded ? '' : service.number)
                    }
                    className="w-full min-h-[48px] flex items-start justify-between gap-4 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-lg"
                  >
                    <div className="flex items-baseline gap-3 sm:gap-5">
                      <span className="font-mono text-sm font-medium text-sky-700 tabular-nums shrink-0">
                        {service.number}.
                      </span>
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 group-hover:text-sky-800 transition-colors duration-150">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {service.sector}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-sky-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <div className="mt-4 pl-0 sm:pl-9 space-y-4">
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {service.summary}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700">
                        {service.deliverables.map((del) => (
                          <li key={del} className="flex items-start gap-2">
                            <span className="text-sky-700 font-semibold select-none">
                              —
                            </span>
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => onSelectService(service.title)}
                          className="min-h-[44px] inline-flex items-center px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                        >
                          Discuss {service.title}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
