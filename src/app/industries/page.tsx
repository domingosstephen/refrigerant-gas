import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refrigerant Gas Supply by Industry — HVAC, Cold Chain, Industrial & More",
  description:
    "CryoFlux supplies refrigerant gas to commercial HVAC contractors, industrial refrigeration plants, cold chain operators, supermarket chains, and automotive A/C fleets. Tailored supply programs for every sector.",
  alternates: { canonical: "https://www.cryoflux.com/industries" },
  openGraph: {
    title: "Refrigerant Supply by Industry — CryoFlux",
    description: "Purpose-built refrigerant supply programs for HVAC, industrial refrigeration, cold chain, supermarket, and automotive sectors.",
    url: "https://www.cryoflux.com/industries",
  },
};

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const industries = [
  {
    slug: "commercial-hvac",
    icon: "🏢",
    title: "Commercial HVAC",
    subtitle: "Split systems, chillers, rooftop units, and VRF",
    desc: "The commercial HVAC sector demands consistent, high-purity refrigerant supply across multiple product codes. Whether you're a national distributor, a multi-state contractor, or a facilities management company, your supply program needs to match the scale and complexity of your operations.",
    challenges: [
      "Managing multiple refrigerant codes across diverse equipment fleets",
      "Meeting EPA Section 608 compliance requirements",
      "Predictable pricing for fixed-fee maintenance contracts",
      "Rapid restocking when demand spikes during peak season",
    ],
    howWeHelp: "We offer volume pricing, quarterly supply agreements, and priority stock reservations for HVAC contractors and distributors with predictable demand. Our EPA-compliant documentation ensures your team is always covered.",
    products: ["R-410A", "R-32", "R-22", "R-407C"],
    href: "/industries/commercial-hvac",
    imageAlt: "Commercial HVAC rooftop units on a commercial building — refrigerant supply for contractors and distributors",
  },
  {
    slug: "industrial-refrigeration",
    icon: "🏭",
    title: "Industrial Refrigeration",
    subtitle: "Process cooling, pharmaceutical, chemical plants",
    desc: "Industrial refrigeration systems operate under extreme conditions — continuous duty cycles, precise temperature control requirements, and zero tolerance for contamination. The right refrigerant specification isn't a preference; it's an engineering requirement.",
    challenges: [
      "Strict purity requirements for food-grade and pharmaceutical cold storage",
      "Hazardous area classifications requiring specific refrigerant properties",
      "Long planned maintenance windows requiring advance supply planning",
      "Complex regulatory requirements for industrial refrigerant handling",
    ],
    howWeHelp: "We supply industrial-grade refrigerants with AHRI 700 purity certification, provide complete SDS and MSDS documentation, and offer advance-order scheduling aligned to your planned maintenance calendar.",
    products: ["R-507A", "R-404A", "R-717 (Ammonia)", "R-744 (CO₂)"],
    href: "/industries/industrial-refrigeration",
    imageAlt: "Industrial refrigeration plant with large compressor units — bulk refrigerant gas supply for industrial operations",
  },
  {
    slug: "cold-chain",
    icon: "🚛",
    title: "Cold Chain & Logistics",
    subtitle: "Transport refrigeration, warehousing, 3PL",
    desc: "Cold chain integrity depends on every link working. When a transport refrigeration unit (TRU) goes down on a loaded trailer, you have hours — not days — to resolve it. Your refrigerant supply needs to be where your fleet is, when your fleet needs it.",
    challenges: [
      "Fleet-wide TRU maintenance across multiple geographic locations",
      "R-134a and R-404A cross-stocking for mixed equipment fleets",
      "International shipments requiring multi-country compliance documentation",
      "Emergency supply requirements for breakdowns in the field",
    ],
    howWeHelp: "We supply R-134a, R-404A, and R-452A for TRU applications with rapid-dispatch options. Our logistics team can pre-position stock at your depot locations or coordinate emergency supply for fleet breakdown events.",
    products: ["R-134a", "R-404A", "R-452A", "R-407F"],
    href: "/industries/cold-chain",
    imageAlt: "Refrigerated transport trucks at a logistics depot — cold chain refrigerant supply for fleet operators",
  },
  {
    slug: "supermarket",
    icon: "🛒",
    title: "Supermarket & Retail",
    subtitle: "Display cases, rack systems, walk-in coolers",
    desc: "Supermarket refrigeration is one of the largest consumers of commercial refrigerant globally. EU F-Gas Phase-Down requirements are forcing supermarket operators to transition away from high-GWP refrigerants. CryoFlux supplies both legacy and transition-ready refrigerants to help you manage that process.",
    challenges: [
      "High-volume recurring demand for R-404A and lower-GWP alternatives",
      "EU F-Gas Regulation Phase-Down compliance and transition planning",
      "Multi-site supply coordination for regional and national chains",
      "Rack system contractor supply contracts with SLA requirements",
    ],
    howWeHelp: "We supply R-404A for ongoing servicing alongside R-448A and R-449A for Phase-Down compliant retrofits. Volume supply agreements and multi-site delivery coordination available for chains with 10+ locations.",
    products: ["R-404A", "R-448A", "R-449A", "R-744 (CO₂)"],
    href: "/industries/supermarket",
    imageAlt: "Supermarket refrigeration display cases and walk-in cooler systems — commercial refrigerant supply",
  },
  {
    slug: "automotive",
    icon: "🚗",
    title: "Automotive & Vehicle A/C",
    subtitle: "Passenger cars, commercial vehicles, mobile A/C",
    desc: "Automotive air conditioning is undergoing rapid change. R-134a has been the standard for decades but EU MAC Directive and corporate fleet sustainability requirements are accelerating the transition to R-1234yf in newer vehicles. CryoFlux supplies both.",
    challenges: [
      "Mixed fleet servicing requiring both R-134a and R-1234yf",
      "Compliance with EU MAC Directive for new vehicle types",
      "High-volume workshop supply with consistent cylinder availability",
      "Accurate product labeling and handling documentation",
    ],
    howWeHelp: "We supply both R-134a and R-1234yf in automotive-service cylinder sizes with full compliance documentation. Workshop supply accounts with monthly billing available for garages and fleet service operations.",
    products: ["R-134a", "R-1234yf"],
    href: "/industries/automotive",
    imageAlt: "Automotive air conditioning service — R-134a and R-1234yf refrigerant supply for garages and fleet workshops",
  },
  {
    slug: "food-processing",
    icon: "🍖",
    title: "Food Processing & Manufacturing",
    subtitle: "Food-grade refrigeration, blast freezing, processing lines",
    desc: "Food manufacturing facilities require refrigerant supply that meets food-grade standards, integrates with HACCP documentation requirements, and supports continuous operation. A refrigerant shortage on a processing line isn't just inconvenient — it can mean product loss and production stoppages.",
    challenges: [
      "Food-grade purity certification requirements for incidental contact risk",
      "Continuous operation requirements with planned maintenance windows",
      "HACCP documentation integration for regulatory compliance",
      "High-volume recurring supply with no tolerance for substitution",
    ],
    howWeHelp: "We supply food-grade specification refrigerants with chain-of-custody documentation and support HACCP audit requirements. Supply agreement structures with guaranteed lead times available for production-critical applications.",
    products: ["R-507A", "R-404A", "R-717 (Ammonia)", "R-744 (CO₂)"],
    href: "/industries/food-processing",
    imageAlt: "Food processing facility with blast freezing equipment — food-grade refrigerant supply",
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* ── Page Header ──────────────────────────── */}
      <section
        className="relative pt-32 pb-16 lg:pt-40 lg:pb-20"
        style={{ background: "linear-gradient(135deg, #0d2c39 0%, #1e4482 100%)" }}
        aria-label="Industries page header"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li><Link href="/" className="hover:text-white/80 transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80">Industries</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <p className="eyebrow mb-3" style={{ color: "#7dd2e0" }}>Industries we serve</p>
            <h1 className="text-white mb-5">
              Refrigerant supply built around how your industry actually works.
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Different industries have different demand profiles, compliance requirements, and tolerance for supply disruption. We structure our programs around your reality — not a one-size-fits-all catalogue.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/quote" className="btn-primary">
                Request a Custom Quote
                <ArrowRight />
              </Link>
              <Link href="/contact" className="btn-ghost">
                Discuss Your Requirements
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Industry nav ─────────────────────────── */}
      <div className="bg-white border-b border-slate-100 sticky top-[64px] lg:top-[80px] z-40">
        <div className="container-site">
          <nav aria-label="Jump to industry section" className="overflow-x-auto">
            <ul className="flex items-center gap-1 py-3 min-w-max" role="list">
              {industries.map((ind) => (
                <li key={ind.slug}>
                  <a
                    href={`#${ind.slug}`}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-navy-900 hover:bg-slate-50 transition-colors"
                  >
                    <span aria-hidden="true">{ind.icon}</span>
                    {ind.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* ── Industry Sections ─────────────────────── */}
      <div className="bg-white">
        {industries.map((industry, idx) => (
          <section
            key={industry.slug}
            id={industry.slug}
            className={`section-py ${idx % 2 === 1 ? "bg-slate-50" : "bg-white"}`}
            aria-labelledby={`${industry.slug}-heading`}
          >
            <div className="container-site">
              <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${idx % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>

                {/* Copy */}
                <div className={idx % 2 === 1 ? "lg:col-start-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl" aria-hidden="true">{industry.icon}</span>
                    <p className="eyebrow">{industry.subtitle}</p>
                  </div>
                  <h2 id={`${industry.slug}-heading`} className="mb-4">{industry.title}</h2>
                  <p className="text-slate-600 text-base leading-relaxed mb-6">{industry.desc}</p>

                  {/* Challenges */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      Common supply challenges
                    </h3>
                    <ul className="space-y-2" aria-label={`${industry.title} supply challenges`}>
                      {industry.challenges.map((ch) => (
                        <li key={ch} className="flex items-start gap-2.5 text-sm text-slate-600">
                          <svg className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                          </svg>
                          {ch}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* How we help */}
                  <div className="p-5 rounded-2xl bg-ice-50 border border-ice-100 mb-6">
                    <h3 className="text-sm font-semibold text-ice-800 mb-2">How CryoFlux helps</h3>
                    <p className="text-sm text-ice-900 leading-relaxed">{industry.howWeHelp}</p>
                  </div>

                  {/* Products */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Common products for this sector:</p>
                    <div className="flex flex-wrap gap-2">
                      {industry.products.map((p) => (
                        <span key={p} className="text-xs font-semibold px-3 py-1.5 bg-navy-50 text-navy-700 border border-navy-100 rounded-full">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link href="/quote" className="btn-primary text-sm py-2.5 px-5">
                      Get a Quote for {industry.title}
                      <ArrowRight />
                    </Link>
                  </div>
                </div>

                {/* Image placeholder */}
                <div className={idx % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <div
                    className="photo-placeholder aspect-[4/3] w-full rounded-3xl"
                    role="img"
                    aria-label={`Photo placeholder: ${industry.imageAlt}`}
                  >
                    <div className="text-center p-8">
                      <div className="text-5xl mb-3" aria-hidden="true">📷</div>
                      <p className="font-semibold text-slate-500 mb-1">{industry.title} Image</p>
                      <p className="text-slate-400 text-xs max-w-xs mx-auto italic">
                        {industry.imageAlt}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ── CTA ──────────────────────────────────── */}
      <section
        className="section-py"
        style={{ background: "linear-gradient(135deg, #1e4482 0%, #0d2c39 100%)" }}
        aria-label="Industry CTA"
      >
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-white mb-4">
                Your industry. Your supply program.
              </h2>
              <p className="text-white/65 text-lg leading-relaxed">
                We don't send you a standard price list and leave you to figure it out. Every new account starts with a supply needs assessment so we can match you with the right products, packaging, and delivery structure.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <Link href="/quote" className="btn-primary justify-center py-4">
                Request a Custom Quote
                <ArrowRight />
              </Link>
              <Link href="/contact" className="btn-ghost justify-center py-4">
                Speak to Our Supply Team
              </Link>
              <p className="text-white/40 text-sm text-center">No commitment required. 24-hour response guaranteed.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
