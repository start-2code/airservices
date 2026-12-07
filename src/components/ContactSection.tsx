import {useEffect, useState} from 'react';
import {Check, CheckCircle2, Copy, Mail, MapPin} from 'lucide-react';
import {CONTACT_EMAIL, OFFICES} from '../data/siteContent';

interface ContactSectionProps {
  prefilledTopic: string;
}

export function ContactSection({prefilledTopic}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState<'Civil Aviation' | 'Military / Defence' | 'Airport Operator'>('Civil Aviation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledTopic) {
      setMessage(`Enquiry regarding: ${prefilledTopic}`);
      setSubmitted(false);
    }
  }, [prefilledTopic]);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailOk) {
      setError('Please enter a valid work or personal email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please share brief details of your project or enquiry.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-slate-50 border-t border-slate-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels & UK Offices */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium text-sky-700 tracking-wide mb-2">
                Contact &amp; UK Offices
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Speak with our ATM &amp; Airport consultancy team
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Reach Airservices UK Limited directly regarding consultancy mandates, technical integration, or specialist resourcing.
              </p>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-2xl">
              <div className="text-xs font-medium text-slate-500 mb-1">
                Direct Corporate Email
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-base font-semibold text-sky-700 hover:text-sky-800 min-h-[44px]"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('email', CONTACT_EMAIL)}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {copiedId === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {OFFICES.map((office) => {
                const fullAddress = `${office.company}, ${office.lines.join(', ')}`;
                return (
                  <div
                    key={office.label}
                    className="p-5 bg-white border border-slate-200 rounded-2xl"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <MapPin
                          className="w-4 h-4 text-sky-700 mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <div className="text-xs font-medium text-slate-500">
                            {office.label}
                          </div>
                          <div className="mt-1 text-sm font-semibold text-slate-900">
                            {office.company}
                          </div>
                          <address className="not-italic mt-1 text-sm text-slate-600 leading-relaxed">
                            {office.lines.map((line) => (
                              <div key={line}>{line}</div>
                            ))}
                          </address>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(office.postcode, fullAddress)}
                        aria-label={`Copy ${office.label} address`}
                        className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors duration-150 shrink-0"
                      >
                        {copiedId === office.postcode ? (
                          <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <Copy className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Validated Consultation Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2
                  className="w-12 h-12 text-emerald-700 mx-auto"
                  aria-hidden="true"
                />
                <h3 className="text-xl font-bold text-slate-900">
                  Consultation Request Received
                </h3>
                <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
                  Thank you, <span className="font-medium text-slate-900">{name}</span>. Your enquiry for{' '}
                  <span className="font-medium text-slate-900">{sector}</span> has been logged for review by our Surrey consultancy team.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setOrganization('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="min-h-[44px] px-5 py-2 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Request a Consultation
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Provide brief programme details and we will respond within one business day.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Organisation / ANSP / Airport
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Optional"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organisation.com"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-slate-800 mb-1.5">
                      Operational Domain
                    </span>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
                      {(
                        [
                          {value: 'Civil Aviation', label: 'Civil'},
                          {value: 'Military / Defence', label: 'Military'},
                          {value: 'Airport Operator', label: 'Airport'},
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setSector(opt.value)}
                          className={`min-h-[36px] px-2 text-xs font-medium rounded-md transition-colors duration-150 ${
                            sector === opt.value
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Project Scope or Enquiry
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Outline your ATM, airport, systems integration, or resourcing requirements..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 text-sm font-medium text-white bg-slate-900 hover:bg-sky-800 active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
                >
                  Send Consultation Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
