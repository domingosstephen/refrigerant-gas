import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About CryoFlux — ISO-Certified Wholesale Refrigerant Supplier Since 2012",
  description:
    "CryoFlux is a wholesale refrigerant gas supplier with 12+ years of international supply experience. ISO 9001, ISO 14001, and EPA 608 certified. Serving 2,400+ clients across 40+ countries.",
  alternates: { canonical: "https://www.cryoflux.com/about" },
  openGraph: {
    title: "About CryoFlux | Wholesale Refrigerant Supplier",
    description: "12+ years of ISO-certified refrigerant supply. 2,400+ clients. 40+ countries. Learn about our certifications, values, and supply philosophy.",
    url: "https://www.cryoflux.com/about",
  },
};

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const certifications = [
  {
    code: "ISO 9001:2015",
    title: "Quality Management System",
    desc: "Our quality management processes are ISO 9001:2015 certified, covering procurement, testing, packing, and dispatch of all refrigerant products. Audit conducted annually.",
    relevance: "Guarantees consistent process quality and product traceability from source to delivery.",
  },
  {
    code: "ISO 14001:2015",
    title: "Environmental Management System",
    desc: "Our environmental management system is certified to ISO 14001:2015, reflecting our commitment to responsible handling of fluorinated gases and minimizing environmental impact.",
    relevance: "Ensures compliant handling, storage, and disposal of refrigerants with active ODP/GWP risk management.",
  },
  {
    code: "EPA Section 608",
    title: "US EPA Refrigerant Handling",
    desc: "EPA Section 608 certified for the purchase, handling, and recovery of regulated refrigerants in the United States. All applicable transactions meet federal requirements.",
    relevance: "Essential for US-based transactions. Ensures compliance with Clean Air Act Section 608 regulations.",
  },
  {
    code: "EU F-Gas Compliant",
    title: "EU Fluorinated Gases Regulation",
    desc: "Fully compliant with EU Regulation No 517/2014 on fluorinated greenhouse gases. We are a registered supplier on the F-Gas portal and provide compliant documentation for all EU shipments.",
    relevance: "Required for all refrigerant transactions within the European Union. Includes Phase-Down quota compliance.",
  },
  {
    code: "AHRI 700",
    title: "Refrigerant Purity Standard",
    desc: "All refrigerants are tested to AHRI Standard 700 — the Air-Conditioning, Heating, and Refrigeration Institute's specification for fluorocarbon refrigerants — before dispatch.",
    relevance: "Industry-standard purity benchmark. Ensures moisture, non-condensables, and contaminants are within safe operating limits.",
  },
];

const timeline = [
  { year: "2012", event: "CryoFlux founded with operations in the USA and UK. Initial focus on wholesale R-22 and R-410A supply to regional HVAC distributors." },
  { year: "2015", event: "ISO 9001:2015 certification achieved. European operations formalized with establishment of EU logistics hub." },
  { year: "2017", event: "R-134a and R-404A product lines launched. Cold chain and transport refrigeration sector added to client portfolio." },
  { year: "2019", event: "ISO 14001:2015 environmental management certification. Operations expanded to serve 25 countries." },
  { year: "2021", event: "EU F-Gas compliance program established ahead of Phase-Down regulatory changes. R-32 and HFO blend supply launched." },
  { year: "2023", event: "2,000th active client account reached. New bulk logistics partnership enabling ISO tank supply across North America and Europe." },
  { year: "2024", event: "40+ countries served. R-448A and R-449A low-GWP transition products added in response to EU F-Gas Phase-Down acceleration." },
];

const values = [
  {
    title: "Transparency over promises",
    desc: "We tell you what we can do — not what you want to hear. If a product is out of stock, we say so. If a lead time changes, we notify you before you have to ask.",
  },
  {
    title: "Compliance is not a checkbox",
    desc: "We treat regulatory compliance as an operational foundation, not a sales point. Every shipment is documentarily complete because that's how we run our business — not because we remembered to include it.",
  },
  {
    title: "Relationships, not transactions",
    desc: "Our longest client relationships are over 10 years old. We build them by solving real supply problems, not by undercutting on price and disappearing when things get complicated.",
  },
  {
    title: "Environmental responsibility",
    desc: "We actively source lower-GWP alternatives, help clients plan regulatory transitions, and maintain ISO 14001 certification as an active operating commitment — not a marketing credential.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Page Header ──────────────────────────── */}
      <section
        className="relative pt-32 pb-16 lg:pt-40 lg:pb-24"
        style={{ background: "linear-gradient(135deg, #121f3e 0%, #1e6276 100%)" }}
        aria-label="About page header"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li><Link href="/" className="hover:text-white/80 transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80">About</li>
            </ol>
          </nav>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="eyebrow mb-3" style={{ color: "#7dd2e0" }}>About CryoFlux</p>
              <h1 className="text-white mb-5">
                12 years building the supply chain that serious operators rely on.
              </h1>
              <p className="text-white/70 text-lg leading-relaxed">
                CryoFlux was founded on a straightforward premise: the refrigerant industry needed a wholesale supplier that treated compliance, purity, and communication as operational standards — not upsells. Twelve years, 2,400+ clients, and 40+ countries later, that hasn't changed.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "2012", label: "Founded" },
                { value: "40+", label: "Countries served" },
                { value: "2,400+", label: "Active clients" },
                { value: "98.4%", label: "On-time delivery" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/[0.08] border border-white/10 rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-display)", color: "#7dd2e0" }}>
                    {stat.value}
                  </div>
                  <div className="text-white/55 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Story ────────────────────────────── */}
      <section className="section-py bg-white" aria-labelledby="story-heading">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="eyebrow mb-3">Our story</p>
              <h2 id="story-heading" className="mb-5">
                Built by operators, for operators.
              </h2>
              <div className="space-y-4 text-slate-600 text-base leading-relaxed">
                <p>
                  CryoFlux was founded by professionals who had seen firsthand what bad refrigerant supply looked like — shipments arriving without documentation, off-spec product causing compressor damage, suppliers who couldn't answer a compliance question without a 3-day delay.
                </p>
                <p>
                  We built CryoFlux to be the supplier we wished existed: one that could answer technical questions directly, ship on time consistently, and make sure that every piece of paper the client needed was in the box before the box left our facility.
                </p>
                <p>
                  Today we supply everything from single technicians ordering one cylinder to national distributors with annual supply agreements in the hundreds of thousands of kilograms. The operating standards that made the first client trust us are the same ones that keep the 2,400th client coming back.
                </p>
              </div>
            </div>

            {/* Team photo placeholder */}
            <div>
              <div
                className="photo-placeholder aspect-[4/3] w-full rounded-3xl"
                role="img"
                aria-label="Photo placeholder: CryoFlux team in a warehouse facility — founder and operations team"
              >
                <div className="text-center p-8">
                  <div className="text-5xl mb-3" aria-hidden="true">📷</div>
                  <p className="font-semibold text-slate-500 mb-1">Team Photo Placeholder</p>
                  <p className="text-slate-400 text-sm max-w-xs mx-auto">
                    Recommended: Real team photo in warehouse or office environment — builds trust and credibility.
                  </p>
                  <p className="text-slate-400 text-xs mt-2 italic">
                    Alt text: "CryoFlux supply team in certified refrigerant warehouse facility"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────── */}
      <section className="section-py bg-slate-50" aria-labelledby="values-heading">
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="eyebrow mb-3">How we operate</p>
            <h2 id="values-heading" className="mb-4">The principles behind every shipment.</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              We don't frame these as marketing values. They are operating rules. The way we actually make decisions every day.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="p-8 rounded-2xl bg-white shadow-card">
                <div className="divider" />
                <h3 className="text-navy-900 mb-3 text-xl">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ───────────────────────── */}
      <section className="section-py bg-white" aria-labelledby="certs-heading" id="certifications">
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="eyebrow mb-3">Certifications & compliance</p>
            <h2 id="certs-heading" className="mb-4">
              Every certification your compliance team will ask for.
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Our certifications aren't decorations. They represent audited operational standards maintained annually. Copies available on request for any client due diligence requirement.
            </p>
          </div>

          <div className="space-y-4">
            {certifications.map((cert) => (
              <div
                key={cert.code}
                className="flex flex-col sm:flex-row items-start gap-5 p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-card transition-all duration-200"
              >
                <div className="flex-shrink-0">
                  <div className="px-3 py-2 bg-navy-950 text-white rounded-xl font-bold text-sm">
                    {cert.code}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-navy-900 mb-1 text-lg">{cert.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-2">{cert.desc}</p>
                  <div className="flex items-start gap-2">
                    <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-green-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <p className="text-sm text-slate-600 font-medium italic">{cert.relevance}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm mb-4">
              Certification documents available for download or provided on request for client due diligence and procurement processes.
            </p>
            <Link href="/contact" className="btn-secondary">
              Request Certification Documents
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Timeline ─────────────────────────────── */}
      <section className="section-py bg-slate-50" aria-labelledby="timeline-heading">
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="eyebrow mb-3">Company history</p>
            <h2 id="timeline-heading" className="mb-4">12 years of growth.</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[20px] top-0 bottom-0 w-0.5 bg-slate-200" aria-hidden="true" />
              <div className="space-y-8">
                {timeline.map((item) => (
                  <div key={item.year} className="flex items-start gap-6 relative">
                    <div
                      className="w-10 h-10 rounded-full bg-navy-950 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold relative z-10 shadow-md"
                      aria-hidden="true"
                    >
                      {item.year.slice(2)}
                    </div>
                    <div className="pt-1.5 pb-4">
                      <span className="text-sm font-bold text-ice-600 mb-1 block">{item.year}</span>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Warehouse / Facility photos ──────────── */}
      <section className="section-py bg-white" aria-label="Facility photos">
        <div className="container-site">
          <div className="text-center mb-10">
            <p className="eyebrow mb-3">Our facilities</p>
            <h2 className="mb-4">Certified storage, purpose-built for refrigerants.</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              All products are stored in temperature-controlled, ATEX-rated facilities certified for hazardous gas storage. Every dispatch bay is equipped for full documentation processing before shipment leaves our facility.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: "Main Warehouse", alt: "CryoFlux certified refrigerant storage warehouse with cylinder racking systems" },
              { label: "Quality Testing Lab", alt: "CryoFlux on-site refrigerant purity testing laboratory — AHRI 700 compliant analysis equipment" },
              { label: "Dispatch & Logistics", alt: "CryoFlux dispatch facility — cylinder palletizing and hazmat documentation processing" },
            ].map((ph) => (
              <div
                key={ph.label}
                className="photo-placeholder aspect-[4/3] w-full rounded-2xl"
                role="img"
                aria-label={`Photo placeholder: ${ph.alt}`}
              >
                <div className="text-center p-6">
                  <div className="text-4xl mb-2" aria-hidden="true">📷</div>
                  <p className="font-semibold text-slate-500 text-sm mb-1">{ph.label}</p>
                  <p className="text-slate-400 text-xs italic max-w-[180px] mx-auto">{ph.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section
        className="section-py"
        style={{ background: "linear-gradient(135deg, #1e4482 0%, #0d2c39 100%)" }}
        aria-label="About page CTA"
      >
        <div className="container-site text-center">
          <h2 className="text-white mb-4">Ready to work with a supplier you can count on?</h2>
          <p className="text-white/65 text-lg max-w-xl mx-auto mb-8">
            Join 2,400+ operators across 40 countries who trust CryoFlux for consistent, compliant refrigerant supply.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/quote" className="btn-primary py-4 px-8">
              Request a Quote
              <ArrowRight />
            </Link>
            <Link href="/contact" className="btn-ghost py-4 px-8">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
