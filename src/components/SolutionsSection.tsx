import {useState} from 'react';
import {ArrowUpRight, Check, Radar, X} from 'lucide-react';
import {SOLUTIONS, type SectorFilter, type SolutionItem} from '../data/siteContent';

interface SolutionsSectionProps {
  onEnquireSolution: (solutionTitle: string) => void;
}

export function SolutionsSection({onEnquireSolution}: SolutionsSectionProps) {
  const [sectorFilter, setSectorFilter] = useState<SectorFilter>('all');
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleSolutions = SOLUTIONS.filter((item) =>
    sectorFilter === 'all' ? true : item.sector === sectorFilter
  );

  return (
    <section id="solutions" className="py-16 md:py-24 bg-white border-t border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-sky-700 tracking-wide mb-2">
              Products &amp; Domain Solutions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Engineered frameworks for civil and military operations
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Practical technical integration packages, operational blueprints, and verification suites designed for Air Navigation Service Providers and airport authorities.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter solutions by aviation sector"
            className="inline-flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 self-start md:self-auto"
          >
            {(
              [
                {key: 'all', label: 'All Sectors'},
                {key: 'civil', label: 'Civil Aviation'},
                {key: 'military', label: 'Military & Defence'},
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={sectorFilter === tab.key}
                onClick={() => setSectorFilter(tab.key)}
                className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                  sectorFilter === tab.key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleSolutions.map((item, idx) => {
            const isWide = item.featured && sectorFilter === 'all' && idx === 0;
            const imgFailed = failedImages[item.id];

            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden transition-colors duration-150 hover:border-slate-300 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  {item.image && (
                    <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                      {!imgFailed ? (
                        <img
                          src={item.image}
                          alt={item.imageAlt ?? item.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({...prev, [item.id]: true}))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-slate-300 p-6 text-center">
                          <Radar className="w-8 h-8 text-sky-400 mb-3" aria-hidden="true" />
                          <span className="text-sm font-medium text-white">{item.title}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2.5">
                      <span className="font-medium text-sky-700">{item.sectorLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.domain}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900 tracking-tight">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(item)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 hover:text-sky-700 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-md"
                  >
                    Inspect Scope
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnquireSolution(item.title)}
                    className="min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium text-sky-800 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                  >
                    Request Brief
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Solution Specification Modal / Bottom Sheet */}
      {selectedSolution && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="solution-modal-title"
          onClick={() => setSelectedSolution(null)}
        >
          <div
            className="w-full sm:max-w-xl bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:hidden pt-3 flex justify-center">
              <div className="w-10 h-1.5 bg-slate-300 rounded-full" aria-hidden="true" />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="font-medium text-sky-700">
                      {selectedSolution.sectorLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedSolution.domain}</span>
                  </div>
                  <h3
                    id="solution-modal-title"
                    className="text-xl font-bold text-slate-900 tracking-tight"
                  >
                    {selectedSolution.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSolution(null)}
                  aria-label="Close solution specification"
                  className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedSolution.details}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <h4 className="text-xs font-semibold text-slate-900 tracking-wide mb-3">
                  Key Operational Outcomes
                </h4>
                <ul className="space-y-2.5">
                  {selectedSolution.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        className="w-4 h-4 text-sky-700 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedSolution(null)}
                  className="min-h-[44px] px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition-colors duration-150"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedSolution.title;
                    setSelectedSolution(null);
                    onEnquireSolution(title);
                  }}
                  className="min-h-[48px] sm:min-h-[44px] px-5 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-sky-800 rounded-lg transition-colors duration-150"
                >
                  Enquire About This Solution
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
