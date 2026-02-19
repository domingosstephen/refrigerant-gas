import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Request a Wholesale Refrigerant Quote — 24hr Response",
  description:
    "Request a wholesale refrigerant gas quote from CryoFlux. Tell us what you need and we'll respond within 24 hours with pricing, lead times, and compliance documentation.",
  alternates: { canonical: "https://www.cryoflux.com/quote" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Get a Refrigerant Supply Quote — CryoFlux",
    description: "24-hour quote turnaround. Volume pricing. Full compliance documentation. Submit your requirements now.",
    url: "https://www.cryoflux.com/quote",
  },
};

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`w-5 h-5 ${className}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
    </svg>
  );
}

export default function QuotePage() {
  return (
    <>
      {/* ── Page Header ──────────────────────────── */}
      <section
        className="relative pt-32 pb-10 lg:pt-40 lg:pb-14"
        style={{ background: "linear-gradient(135deg, #121f3e 0%, #1e4482 100%)" }}
        aria-label="Quote request page header"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li><Link href="/" className="hover:text-white/80 transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80">Request a Quote</li>
            </ol>
          </nav>
          <div className="max-w-2xl">
            <p className="eyebrow mb-3" style={{ color: "#7dd2e0" }}>Get a quote</p>
            <h1 className="text-white mb-4">
              Tell us what you need. We'll handle the rest.
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Fill in the form below. Our supply team reviews every enquiry and responds with a detailed commercial proposal — including pricing, lead times, packaging options, and compliance documentation — within 24 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* ── Form + Benefits ──────────────────────── */}
      <section className="section-py bg-slate-50" aria-label="Quote request form">
        <div className="container-site">
          <div className="grid lg:grid-cols-[2fr_1fr] gap-10 lg:gap-16 items-start">

            {/* ── Form ── */}
            <div className="bg-white rounded-3xl shadow-card p-8 lg:p-10">
              <h2 className="text-navy-900 mb-2 text-2xl">Quote request form</h2>
              <p className="text-slate-500 text-sm mb-8">
                All fields marked <span className="text-red-500">*</span> are required. The more detail you provide, the more accurate and useful our proposal will be.
              </p>

              {/* NOTE: This is a server-rendered form skeleton.
                  In production, connect to a server action, Formspree, or your CRM webhook.
                  Never expose API keys client-side. */}
              <form
                method="POST"
                action="/api/quote"
                className="space-y-6"
                aria-label="Refrigerant quote request form"
                noValidate
              >

                {/* ── Contact Information ── */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 w-full">
                    Your contact information
                  </legend>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="first-name" className="block text-sm font-medium text-navy-800 mb-1.5">
                        First name <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="first-name"
                        name="first_name"
                        autoComplete="given-name"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                        placeholder="James"
                      />
                    </div>
                    <div>
                      <label htmlFor="last-name" className="block text-sm font-medium text-navy-800 mb-1.5">
                        Last name <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="last-name"
                        name="last_name"
                        autoComplete="family-name"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                        placeholder="Collins"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-navy-800 mb-1.5">
                        Business email <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                        placeholder="james@company.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-navy-800 mb-1.5">
                        Phone number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        autoComplete="tel"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                        placeholder="+1 555 000 0000"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="company" className="block text-sm font-medium text-navy-800 mb-1.5">
                        Company name <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        autoComplete="organization"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                        placeholder="SunState HVAC Services"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* ── Order Details ── */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 w-full">
                    What do you need?
                  </legend>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="refrigerant" className="block text-sm font-medium text-navy-800 mb-1.5">
                        Refrigerant type(s) <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <select
                        id="refrigerant"
                        name="refrigerant"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                        defaultValue=""
                      >
                        <option value="" disabled>Select primary refrigerant</option>
                        <optgroup label="Common HFCs">
                          <option value="R-410A">R-410A</option>
                          <option value="R-134a">R-134a</option>
                          <option value="R-32">R-32</option>
                          <option value="R-404A">R-404A</option>
                          <option value="R-507A">R-507A</option>
                          <option value="R-407C">R-407C</option>
                        </optgroup>
                        <optgroup label="HCFCs (Legacy)">
                          <option value="R-22">R-22 (Reclaimed)</option>
                        </optgroup>
                        <optgroup label="HFO Blends (Low GWP)">
                          <option value="R-448A">R-448A</option>
                          <option value="R-449A">R-449A</option>
                          <option value="R-452A">R-452A</option>
                          <option value="R-1234yf">R-1234yf</option>
                        </optgroup>
                        <optgroup label="Natural Refrigerants">
                          <option value="R-717">R-717 (Ammonia)</option>
                          <option value="R-744">R-744 (CO₂)</option>
                          <option value="R-290">R-290 (Propane)</option>
                        </optgroup>
                        <option value="multiple">Multiple / Not sure — I'll specify below</option>
                        <option value="other">Other — I'll specify below</option>
                      </select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="quantity" className="block text-sm font-medium text-navy-800 mb-1.5">
                          Estimated quantity <span className="text-red-500" aria-label="required">*</span>
                        </label>
                        <input
                          type="text"
                          id="quantity"
                          name="quantity"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                          placeholder="e.g. 500 lbs / 20 cylinders / 1 IBC"
                        />
                      </div>
                      <div>
                        <label htmlFor="frequency" className="block text-sm font-medium text-navy-800 mb-1.5">
                          Purchase frequency
                        </label>
                        <select
                          id="frequency"
                          name="frequency"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                          defaultValue=""
                        >
                          <option value="" disabled>Select frequency</option>
                          <option value="one-off">One-off purchase</option>
                          <option value="monthly">Monthly</option>
                          <option value="quarterly">Quarterly</option>
                          <option value="annual-agreement">Annual supply agreement</option>
                          <option value="as-needed">As needed / irregular</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="packaging" className="block text-sm font-medium text-navy-800 mb-1.5">
                        Preferred packaging
                      </label>
                      <select
                        id="packaging"
                        name="packaging"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                        defaultValue=""
                      >
                        <option value="" disabled>Select packaging preference</option>
                        <option value="small-cylinders">Small cylinders (10–30 lb)</option>
                        <option value="large-cylinders">Large cylinders (125 lb)</option>
                        <option value="drum">Drums / 1,000 lb totes</option>
                        <option value="ibc">IBCs</option>
                        <option value="bulk-tank">Bulk / ISO tank</option>
                        <option value="mixed">Mixed — I'll specify below</option>
                        <option value="flexible">Flexible / open to recommendation</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="destination" className="block text-sm font-medium text-navy-800 mb-1.5">
                        Delivery destination (country / region) <span className="text-red-500" aria-label="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="destination"
                        name="destination"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                        placeholder="e.g. Florida, USA / Germany / UK"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* ── Additional Info ── */}
                <fieldset>
                  <legend className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 w-full">
                    Anything else we should know?
                  </legend>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-navy-800 mb-1.5">
                      Additional requirements or questions
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors resize-none"
                      placeholder="e.g. multiple refrigerant types, specific documentation requirements, preferred incoterms, supply agreement interest, or any technical questions..."
                    />
                  </div>
                </fieldset>

                {/* ── How did you find us ── */}
                <div>
                  <label htmlFor="source" className="block text-sm font-medium text-navy-800 mb-1.5">
                    How did you find CryoFlux?
                  </label>
                  <select
                    id="source"
                    name="source"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm bg-slate-50 focus:outline-none focus:ring-2 focus:ring-ice-400 focus:border-transparent focus:bg-white transition-colors"
                    defaultValue=""
                  >
                    <option value="" disabled>Select an option</option>
                    <option value="google-search">Google search</option>
                    <option value="industry-referral">Industry referral</option>
                    <option value="existing-client">Existing client recommendation</option>
                    <option value="trade-show">Trade show / event</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* ── Privacy & Consent ── */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="privacy_consent"
                      required
                      className="mt-1 flex-shrink-0 w-4 h-4 rounded border-slate-300 text-ice-600 focus:ring-ice-400"
                      aria-required="true"
                    />
                    <span className="text-xs text-slate-500 leading-relaxed">
                      I confirm I have read and agree to CryoFlux's{" "}
                      <Link href="/privacy" className="text-ice-600 hover:text-ice-700 underline">Privacy Policy</Link>.
                      My contact information will be used solely to respond to this enquiry and to communicate about related supply matters. I can withdraw consent at any time.
                      <span className="text-red-500 ml-1" aria-label="required">*</span>
                    </span>
                  </label>
                </div>

                {/* ── Submit ── */}
                <button
                  type="submit"
                  className="btn-primary w-full justify-center py-4 text-base"
                  aria-label="Submit quote request"
                >
                  Send My Quote Request
                  <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>

                <p className="text-center text-xs text-slate-400">
                  We respond to all quote requests within 24 business hours. Your information is never shared with third parties.
                </p>
              </form>
            </div>

            {/* ── Sidebar benefits ── */}
            <aside aria-label="Why request a quote from CryoFlux">
              <div className="sticky top-28 space-y-6">

                {/* What to expect */}
                <div className="bg-white rounded-2xl shadow-card p-6">
                  <h3 className="text-navy-900 mb-4">What happens next?</h3>
                  <ol className="space-y-4" aria-label="Quote process steps">
                    {[
                      { n: "1", title: "We review your request", desc: "Our supply team reads every submission and matches your requirements to available stock." },
                      { n: "2", title: "You get a detailed proposal", desc: "Within 24 business hours: pricing, lead times, packaging options, and compliance documents." },
                      { n: "3", title: "You decide, no pressure", desc: "There's no obligation. If the proposal works for you, we proceed. If not, no hard feelings." },
                    ].map((step) => (
                      <li key={step.n} className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-full bg-navy-950 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold" aria-hidden="true">
                          {step.n}
                        </div>
                        <div>
                          <p className="font-semibold text-navy-900 text-sm">{step.title}</p>
                          <p className="text-slate-500 text-xs leading-relaxed">{step.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Trust indicators */}
                <div className="bg-navy-950 rounded-2xl p-6">
                  <h3 className="text-white mb-4 text-lg">Every quote includes:</h3>
                  <ul className="space-y-3" aria-label="Quote inclusions">
                    {[
                      "Unit and total pricing with volume tiers",
                      "Lead time and shipping estimate",
                      "Packaging options and cylinder return terms",
                      "Certificate of Analysis sample",
                      "Applicable compliance documentation",
                      "Incoterms options (EXW, CIF, DDP)",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckIcon className="text-ice-400 flex-shrink-0 mt-0.5" />
                        <span className="text-white/75 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Alternative contact */}
                <div className="bg-white rounded-2xl shadow-card p-6">
                  <h3 className="text-navy-900 mb-3 text-base">Prefer to talk first?</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">
                    Our supply team is available Mon–Fri, 8am–6pm EST / CET.
                  </p>
                  <a
                    href="tel:+18000000000"
                    className="flex items-center gap-2 text-ice-600 font-semibold text-sm hover:text-ice-700 transition-colors mb-2"
                    aria-label="Call CryoFlux USA office"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                    </svg>
                    +1 800 CRYOFLUX (USA)
                  </a>
                  <a
                    href="mailto:supply@cryoflux.com"
                    className="flex items-center gap-2 text-ice-600 font-semibold text-sm hover:text-ice-700 transition-colors"
                    aria-label="Email CryoFlux supply team"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                    supply@cryoflux.com
                  </a>
                </div>

              </div>
            </aside>

          </div>
        </div>
      </section>
    </>
  );
}
