import {EXPERTISE_PILLARS} from '../data/siteContent';

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="py-16 md:py-24 bg-slate-900 text-slate-100 border-t border-slate-800 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-sky-400 tracking-wide mb-2">
              International Footprint &amp; Experience
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Global ATM standards, delivered with local understanding
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Headquartered in Surrey, England with international associate networks across Europe, Africa, and global aviation hubs, Airservices UK deploys culturally diverse teams drawn from Air Navigation Service Providers (ANSPs) and Civil Aviation Authorities (CAAs).
            </p>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              Every assignment balances regulatory rigour with commercial pragmatism so blue-chip partners, defence operators, and airport authorities achieve measurable operational readiness.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-800 border-t border-b border-slate-800">
            {EXPERTISE_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-4">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums tracking-tight">
                    {pillar.metric}
                  </div>
                  <div className="mt-1 text-xs font-medium text-sky-400">
                    {pillar.unit}
                  </div>
                </div>
                <div className="sm:col-span-8">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {pillar.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
