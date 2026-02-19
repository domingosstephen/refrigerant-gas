import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact CryoFlux — Refrigerant Supply Enquiries",
  description:
    "Contact our refrigerant supply team for product enquiries, technical questions, compliance documentation, or to discuss a supply agreement. Offices in USA and Europe.",
  alternates: { canonical: "https://www.cryoflux.com/contact" },
  openGraph: {
    title: "Contact CryoFlux — Refrigerant Supply Experts",
    description: "Get in touch with our supply team for product enquiries, quotes, or technical questions. Response within 4 business hours.",
    url: "https://www.cryoflux.com/contact",
  },
};

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const offices = [
  {
    region: "Americas",
    city: "Atlanta, Georgia",
    country: "USA",
    flag: "🇺🇸",
    phone: "+1 800 CRYOFLUX",
    email: "us@cryoflux.com",
    hours: "Mon–Fri, 8am–6pm EST",
    mapAlt: "CryoFlux USA office location map — Atlanta, Georgia",
  },
  {
    region: "Europe",
    city: "Rotterdam",
    country: "Netherlands",
    flag: "🇳🇱",
    phone: "+31 10 000 0000",
    email: "eu@cryoflux.com",
    hours: "Mon–Fri, 8am–6pm CET",
    mapAlt: "CryoFlux European office location map — Rotterdam, Netherlands",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ── Page Header ──────────────────────────── */}
      <section
        className="relative pt-32 pb-16 lg:pt-40 lg:pb-20"
        style={{ background: "linear-gradient(135deg, #0d2c39 0%, #121f3e 100%)" }}
        aria-label="Contact page header"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li><Link href="/" className="hover:text-white/80 transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80">Contact</li>
            </ol>
          </nav>
          <div className="max-w-2xl">
            <p className="eyebrow mb-3" style={{ color: "#7dd2e0" }}>Contact us</p>
            <h1 className="text-white mb-5">Get in touch with our supply team.</h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Whether you have a product question, a compliance requirement, or just want to understand our supply programs better — we're here. Every enquiry is read and responded to by a real person.
            </p>
          </div>
        </div>
      </section>

      {/* ── Contact Grid ─────────────────────────── */}
      <section className="section-py bg-slate-50" aria-label="Contact options">
        <div className="container-site">
          <div className="grid lg:grid-cols-[2fr_1fr] gap-10 lg:gap-16">

            {/* ── Contact Form ── */}
            <div className="bg-white rounded-3xl shadow-card p-8 lg:p-10">
              <h2 className="text-navy-900 mb-2">Send us a message</h2>
              <p className="text-slate-500 text-sm mb-8">We respond to all messages within 4 business hours. For quote requests, use our{" "}
                <Link href="/quote" className="text-ice-600 hover:text-ice-700 font-medium">dedicated quote form</Link>{" "}for a faster, more detailed response.
              </p>

              <form
                method="POST"
                action="/api/contact"
                className="space-y-5"
                aria-label="Contact form"
                noValidate
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-sm font-medium text-navy-800 mb-1.5">
                      Your name <span className="text-red-500" aria-label="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="c-name"
                      name="name"
                      autoComplete="name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                      placeholder="James Collins"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-company" className="block text-sm font-medium text-navy-800 mb-1.5">
                      Company
                    </label>
                    <input
                      type="text"
                      id="c-company"
                      name="company"
                      autoComplete="organization"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                      placeholder="SunState HVAC Services"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-email" className="block text-sm font-medium text-navy-800 mb-1.5">
                    Email address <span className="text-red-500" aria-label="required">*</span>
                  </label>
                  <input
                    type="email"
                    id="c-email"
                    name="email"
                    autoComplete="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                    placeholder="james@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="c-subject" className="block text-sm font-medium text-navy-800 mb-1.5">
                    Subject / enquiry type <span className="text-red-500" aria-label="required">*</span>
                  </label>
                  <select
                    id="c-subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                    defaultValue=""
                  >
                    <option value="" disabled>Select enquiry type</option>
                    <option value="quote">Request a quote / pricing</option>
                    <option value="product">Product availability question</option>
                    <option value="compliance">Compliance / documentation</option>
                    <option value="supply-agreement">Supply agreement discussion</option>
                    <option value="technical">Technical / specification question</option>
                    <option value="existing-order">Existing order / tracking</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-sm font-medium text-navy-800 mb-1.5">
                    Message <span className="text-red-500" aria-label="required">*</span>
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="c-privacy"
                    name="privacy_consent"
                    required
                    className="mt-1 flex-shrink-0 w-4 h-4 rounded border-slate-300 text-ice-600 focus:ring-ice-400"
                    aria-required="true"
                  />
                  <label htmlFor="c-privacy" className="text-xs text-slate-500 leading-relaxed cursor-pointer">
                    I agree to CryoFlux's{" "}
                    <Link href="/privacy" className="text-ice-600 hover:text-ice-700 underline">Privacy Policy</Link>. My information will be used only to respond to this message.
                    <span className="text-red-500 ml-1" aria-label="required">*</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full justify-center py-3.5"
                  aria-label="Send message"
                >
                  Send Message
                  <ArrowRight />
                </button>
              </form>
            </div>

            {/* ── Sidebar ── */}
            <aside className="space-y-6" aria-label="Contact details">

              {/* Quick links */}
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h3 className="text-navy-900 mb-4">Quick options</h3>
                <div className="space-y-3">
                  <Link
                    href="/quote"
                    className="flex items-center gap-3 p-3 rounded-xl bg-accent text-white hover:bg-accent-hover transition-colors font-semibold text-sm"
                  >
                    <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd"/>
                    </svg>
                    Request a price quote
                  </Link>
                  <a
                    href="mailto:supply@cryoflux.com"
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-navy-800 hover:bg-ice-50 transition-colors text-sm"
                  >
                    <svg className="w-5 h-5 flex-shrink-0 text-ice-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                    Email our supply team
                  </a>
                  <a
                    href="tel:+18000000000"
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-navy-800 hover:bg-ice-50 transition-colors text-sm"
                  >
                    <svg className="w-5 h-5 flex-shrink-0 text-ice-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                    </svg>
                    Call USA: +1 800 CRYOFLUX
                  </a>
                </div>
              </div>

              {/* Response commitment */}
              <div className="bg-navy-950 rounded-2xl p-6">
                <h3 className="text-white mb-3 text-base">Our response commitment</h3>
                <ul className="space-y-2.5">
                  {[
                    { metric: "< 4 hours", label: "General enquiries" },
                    { metric: "< 24 hours", label: "Quote requests" },
                    { metric: "< 2 hours", label: "Urgent supply issues" },
                  ].map((item) => (
                    <li key={item.label} className="flex items-center justify-between">
                      <span className="text-white/60 text-sm">{item.label}</span>
                      <span className="font-bold text-ice-300 text-sm">{item.metric}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-white/40 text-xs mt-4">Response times are during business hours, Mon–Fri.</p>
              </div>

              {/* SDS / compliance docs */}
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h3 className="text-navy-900 mb-2 text-base">Safety Data Sheets</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-3">
                  Need SDS / MSDS documents for a specific refrigerant? Download them directly or contact us for a complete compliance pack.
                </p>
                <Link href="/resources" className="text-sm font-semibold text-ice-600 hover:text-ice-700 flex items-center gap-1 transition-colors">
                  Download SDS Documents <ArrowRight />
                </Link>
              </div>

            </aside>
          </div>

          {/* ── Office Locations ── */}
          <div className="mt-12">
            <h2 className="text-center mb-8">Our offices</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {offices.map((office) => (
                <div key={office.region} className="bg-white rounded-2xl shadow-card overflow-hidden">
                  {/* Map placeholder */}
                  <div
                    className="photo-placeholder aspect-video rounded-none border-0 border-b border-dashed border-slate-200"
                    role="img"
                    aria-label={`Photo placeholder: ${office.mapAlt}`}
                  >
                    <div className="text-center p-6">
                      <div className="text-4xl mb-2" aria-hidden="true">🗺️</div>
                      <p className="font-semibold text-slate-500 text-sm">{office.region} Office</p>
                      <p className="text-slate-400 text-xs italic mt-1">{office.mapAlt}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-2xl" aria-hidden="true">{office.flag}</span>
                      <div>
                        <h3 className="text-navy-900 text-lg mb-0">{office.region} Office</h3>
                        <p className="text-slate-500 text-sm">{office.city}, {office.country}</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-slate-600 hover:text-ice-600 transition-colors">
                        <svg className="w-4 h-4 flex-shrink-0 text-ice-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                        </svg>
                        {office.phone}
                      </a>
                      <a href={`mailto:${office.email}`} className="flex items-center gap-2 text-slate-600 hover:text-ice-600 transition-colors">
                        <svg className="w-4 h-4 flex-shrink-0 text-ice-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                        </svg>
                        {office.email}
                      </a>
                      <p className="flex items-center gap-2 text-slate-500">
                        <svg className="w-4 h-4 flex-shrink-0 text-ice-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                        </svg>
                        {office.hours}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
