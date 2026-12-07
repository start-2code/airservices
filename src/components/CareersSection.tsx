import {useState} from 'react';
import {ArrowUpRight, CheckCircle2, Users, X} from 'lucide-react';
import {
  CAREERS_IMAGE,
  OPEN_ROLES,
  type CareerRole,
  type RoleCategory,
} from '../data/siteContent';

export function CareersSection() {
  const [roleFilter, setRoleFilter] = useState<RoleCategory>('all');
  const [activeRole, setActiveRole] = useState<CareerRole | null>(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantBackground, setApplicantBackground] = useState('');
  const [submittedRole, setSubmittedRole] = useState<string | null>(null);
  const [formError, setFormError] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  const filteredRoles = OPEN_ROLES.filter((role) =>
    roleFilter === 'all' ? true : role.category === roleFilter
  );

  const openApplication = (role: CareerRole) => {
    setActiveRole(role);
    setSubmittedRole(null);
    setFormError('');
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim());
    if (!emailValid) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!applicantBackground.trim()) {
      setFormError('Please provide a brief summary of your ATM or airport background.');
      return;
    }
    setFormError('');
    setSubmittedRole(activeRole?.title ?? 'Specialist Application');
    setApplicantName('');
    setApplicantEmail('');
    setApplicantBackground('');
  };

  return (
    <section id="careers" className="py-16 md:py-24 bg-white border-t border-slate-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split: Culture & Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-12 border-b border-slate-200">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-sky-700 tracking-wide mb-2">
                Recruitment &amp; Careers
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Join an international team of ATM and airport specialists
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Airservices UK actively recruits senior consultants, project managers, and systems engineers with operational aviation backgrounds, strong analytical discipline, and commercial awareness.
              </p>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                We offer competitive compensation packages, multi-national project exposure, and flexible hybrid or office-based working arrangements tailored to senior specialists.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 gap-6">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Flexible Working
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Home, hybrid, and Surrey or international client-site models.
                </p>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Contract &amp; Permanent
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Direct placements and specialist programme engagements.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgFailed ? (
                <img
                  src={CAREERS_IMAGE}
                  alt="Senior Airservices UK aviation consultants reviewing airport layout plans"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 text-slate-600">
                  <Users className="w-8 h-8 text-sky-700 mb-3" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-900">
                    Multinational Aviation Consultancy Team
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Open Roles & Filter Bar */}
        <div className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Current Specialist Openings
            </h3>

            <div
              role="tablist"
              aria-label="Filter open roles by discipline"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 self-start"
            >
              {(
                [
                  {key: 'all', label: 'All'},
                  {key: 'consultancy', label: 'Consultancy'},
                  {key: 'engineering', label: 'Engineering'},
                  {key: 'delivery', label: 'Delivery'},
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={roleFilter === tab.key}
                  onClick={() => setRoleFilter(tab.key)}
                  className={`min-h-[38px] px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                    roleFilter === tab.key
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
            {filteredRoles.map((role) => (
              <div
                key={role.id}
                className="py-5 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
                    <span className="font-medium text-sky-700">
                      {role.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{role.engagement}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.arrangement}</span>
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-slate-900">
                    {role.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-600">{role.summary}</p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => openApplication(role)}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-900 hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                  >
                    Apply / Enquire
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Role Application Drawer / Modal */}
      {activeRole && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
          onClick={() => setActiveRole(null)}
        >
          <div
            className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:hidden pt-3 flex justify-center">
              <div className="w-10 h-1.5 bg-slate-300 rounded-full" aria-hidden="true" />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-sky-700">
                    Recruitment Enquiry · {activeRole.engagement}
                  </p>
                  <h3
                    id="apply-modal-title"
                    className="mt-1 text-xl font-bold text-slate-900 tracking-tight"
                  >
                    {activeRole.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRole(null)}
                  aria-label="Close application form"
                  className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {submittedRole ? (
                <div className="mt-6 py-6 text-center space-y-3">
                  <CheckCircle2
                    className="w-10 h-10 text-emerald-700 mx-auto"
                    aria-hidden="true"
                  />
                  <h4 className="text-lg font-semibold text-slate-900">
                    Application Received
                  </h4>
                  <p className="text-sm text-slate-600 max-w-sm mx-auto">
                    Thank you for submitting your profile for{' '}
                    <span className="font-medium text-slate-900">
                      {submittedRole}
                    </span>
                    . Our recruitment team in Surrey will review your background and respond directly.
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => setActiveRole(null)}
                      className="min-h-[44px] px-5 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-sky-800 rounded-lg transition-colors duration-150"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="mt-5 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="apply-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="apply-name"
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g. Alistair Reid"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="apply-email"
                      type="email"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="apply-bg"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      ATM / Airport Experience Summary
                    </label>
                    <textarea
                      id="apply-bg"
                      rows={3}
                      value={applicantBackground}
                      onChange={(e) => setApplicantBackground(e.target.value)}
                      placeholder="Summarize relevant ANSP, CAA, military, or systems engineering experience..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {formError}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveRole(null)}
                      className="min-h-[44px] px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="min-h-[48px] sm:min-h-[44px] px-5 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-sky-800 rounded-lg transition-colors duration-150"
                    >
                      Submit Interest
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
