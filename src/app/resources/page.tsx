import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refrigerant Resources — SDS, Compliance Guides, Technical Data",
  description:
    "Download Safety Data Sheets (SDS/MSDS), refrigerant technical data sheets, EU F-Gas compliance guides, and EPA Section 608 documentation for R-410A, R-22, R-134a, R-32 and more.",
  alternates: { canonical: "https://www.cryoflux.com/resources" },
  openGraph: {
    title: "Refrigerant Resources — SDS, Compliance & Technical Docs | CryoFlux",
    description: "Free download: Safety Data Sheets, technical specifications, and compliance guides for all major refrigerant gases.",
    url: "https://www.cryoflux.com/resources",
  },
};

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
    </svg>
  );
}

const sdsDocuments = [
  { code: "R-410A", name: "R-410A Safety Data Sheet", format: "PDF", size: "~180 KB", href: "/sds/r410a.pdf", alt: "R-410A Safety Data Sheet download — MSDS for HFC refrigerant handling and safety" },
  { code: "R-22", name: "R-22 Safety Data Sheet", format: "PDF", size: "~175 KB", href: "/sds/r22.pdf", alt: "R-22 Safety Data Sheet download — MSDS for HCFC refrigerant handling" },
  { code: "R-134a", name: "R-134a Safety Data Sheet", format: "PDF", size: "~182 KB", href: "/sds/r134a.pdf", alt: "R-134a Safety Data Sheet download — MSDS for automotive and transport refrigeration" },
  { code: "R-32", name: "R-32 Safety Data Sheet", format: "PDF", size: "~178 KB", href: "/sds/r32.pdf", alt: "R-32 Safety Data Sheet download — MSDS for low-GWP residential AC refrigerant" },
  { code: "R-404A", name: "R-404A Safety Data Sheet", format: "PDF", size: "~185 KB", href: "/sds/r404a.pdf", alt: "R-404A Safety Data Sheet download — MSDS for commercial refrigeration HFC blend" },
  { code: "R-507A", name: "R-507A Safety Data Sheet", format: "PDF", size: "~180 KB", href: "/sds/r507a.pdf", alt: "R-507A Safety Data Sheet download — MSDS for industrial refrigeration" },
  { code: "R-407C", name: "R-407C Safety Data Sheet", format: "PDF", size: "~182 KB", href: "/sds/r407c.pdf", alt: "R-407C Safety Data Sheet download — MSDS for commercial AC and chillers" },
  { code: "R-448A", name: "R-448A Safety Data Sheet", format: "PDF", size: "~190 KB", href: "/sds/r448a.pdf", alt: "R-448A Safety Data Sheet download — MSDS for low-GWP supermarket refrigeration" },
];

const guides = [
  {
    title: "EU F-Gas Regulation Phase-Down: What HVAC Operators Need to Know (2024–2030)",
    desc: "A practical guide to the EU F-Gas Regulation timetable, GWP limits by application, and how to plan your refrigerant transition strategy.",
    category: "Compliance",
    href: "/resources/eu-fgas-guide",
    alt: "EU F-Gas Regulation compliance guide for HVAC operators — phase-down timeline and refrigerant transition",
  },
  {
    title: "EPA Section 608: A Plain-English Guide for HVAC Contractors",
    desc: "Everything US HVAC technicians and contractors need to know about EPA Section 608 certification, purchasing regulations, and record-keeping requirements.",
    category: "Compliance",
    href: "/resources/epa-608-guide",
    alt: "EPA Section 608 compliance guide for HVAC contractors — purchasing and handling refrigerants in the USA",
  },
  {
    title: "R-410A to R-32 Transition Guide: Technical Considerations",
    desc: "Technical comparison of R-410A and R-32, system compatibility requirements, safety considerations for A2L refrigerant handling, and retrofit vs. new-unit strategy.",
    category: "Technical",
    href: "/resources/r410a-to-r32-guide",
    alt: "R-410A to R-32 refrigerant transition technical guide — compatibility and safety considerations",
  },
  {
    title: "R-22 Phase-Out: Options for Legacy System Operators",
    desc: "With R-22 production banned globally, this guide covers your options: reclaimed R-22 sourcing, drop-in replacements (R-407C, R-422D), and when to retrofit vs. replace.",
    category: "Technical",
    href: "/resources/r22-phaseout-guide",
    alt: "R-22 phase-out guide — reclaimed supply, drop-in replacements, and retrofit options for legacy HVAC",
  },
  {
    title: "Refrigerant Purity Standards: AHRI 700 Explained",
    desc: "What AHRI 700 measures, why refrigerant purity matters for system performance and warranties, and how to read a Certificate of Analysis.",
    category: "Technical",
    href: "/resources/ahri-700-explained",
    alt: "AHRI 700 refrigerant purity standard guide — how to read a Certificate of Analysis",
  },
  {
    title: "Bulk vs. Cylinder Supply: Choosing the Right Packaging for Your Operation",
    desc: "Volume thresholds, handling infrastructure requirements, cost comparisons, and regulatory considerations for choosing between cylinder, IBC, and bulk tank supply.",
    category: "Operational",
    href: "/resources/bulk-vs-cylinder-guide",
    alt: "Refrigerant bulk vs cylinder packaging guide — volume thresholds and cost comparison",
  },
];

export default function ResourcesPage() {
  return (
    <>
      {/* ── Header ───────────────────────────────── */}
      <section
        className="relative pt-32 pb-16 lg:pt-40 lg:pb-20"
        style={{ background: "linear-gradient(135deg, #0d2c39 0%, #1e4482 100%)" }}
        aria-label="Resources page header"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li><Link href="/" className="hover:text-white/80 transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80">Resources</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <p className="eyebrow mb-3" style={{ color: "#7dd2e0" }}>Resources & documentation</p>
            <h1 className="text-white mb-5">
              Safety data sheets, compliance guides, and technical resources.
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Everything your technical, compliance, and procurement teams need in one place. All documents are free to download. No registration required.
            </p>
          </div>
        </div>
      </section>

      {/* ── SDS Documents ────────────────────────── */}
      <section className="section-py bg-white" aria-labelledby="sds-heading">
        <div className="container-site">
          <div className="mb-10">
            <p className="eyebrow mb-3">Safety data sheets</p>
            <h2 id="sds-heading" className="mb-3">Safety Data Sheets (SDS / MSDS)</h2>
            <p className="text-slate-500 text-base max-w-2xl">
              Current SDS documents in GHS format compliant with OSHA HazCom 2012 (USA) and EU CLP Regulation. All documents are up to date as of the current year.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sdsDocuments.map((doc) => (
              <a
                key={doc.code}
                href={doc.href}
                className="group flex items-start gap-4 p-5 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-card border border-slate-100 hover:border-ice-200 transition-all duration-200"
                aria-label={doc.alt}
                download
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-xs"
                  style={{ background: "linear-gradient(135deg, #1e4482, #0d2c39)" }}
                  aria-hidden="true"
                >
                  PDF
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-navy-900 text-sm mb-0.5 group-hover:text-ice-600 transition-colors">{doc.name}</p>
                  <p className="text-slate-400 text-xs">{doc.format} · {doc.size}</p>
                </div>
                <DownloadIcon />
              </a>
            ))}
          </div>

          <p className="text-slate-400 text-sm mt-6">
            Can't find the SDS you need?{" "}
            <Link href="/contact" className="text-ice-600 hover:text-ice-700 font-medium">Contact us</Link>{" "}
            and we'll provide it directly.
          </p>
        </div>
      </section>

      {/* ── Guides ───────────────────────────────── */}
      <section className="section-py bg-slate-50" aria-labelledby="guides-heading">
        <div className="container-site">
          <div className="mb-10">
            <p className="eyebrow mb-3">Guides & technical content</p>
            <h2 id="guides-heading" className="mb-3">Compliance guides and technical resources</h2>
            <p className="text-slate-500 text-base max-w-2xl">
              Written by our technical team for HVAC contractors, procurement managers, and compliance officers. No fluff, no sales pitch — just useful information.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="group bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col"
                aria-label={guide.alt}
              >
                {/* Article thumbnail placeholder */}
                <div
                  className="photo-placeholder aspect-[16/9] rounded-none border-0 border-b border-dashed border-slate-200"
                  role="img"
                  aria-label={`Photo placeholder: ${guide.alt}`}
                >
                  <div className="text-center p-4">
                    <div className="text-3xl mb-1" aria-hidden="true">📄</div>
                    <p className="text-slate-400 text-xs italic">{guide.alt}</p>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-ice-600 uppercase tracking-wider mb-2">{guide.category}</span>
                  <h3 className="text-navy-900 mb-2 text-base leading-snug group-hover:text-ice-600 transition-colors flex-1">
                    {guide.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{guide.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ice-600 group-hover:gap-2.5 transition-all">
                    Read guide <ArrowRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section
        className="section-py-sm"
        style={{ background: "linear-gradient(135deg, #1e4482 0%, #0d2c39 100%)" }}
        aria-label="Resources CTA"
      >
        <div className="container-site text-center">
          <h2 className="text-white mb-4">Need something specific?</h2>
          <p className="text-white/65 text-lg mb-8 max-w-xl mx-auto">
            Our technical team can provide custom documentation packages for procurement, compliance audits, or new supplier onboarding.
          </p>
          <Link href="/contact" className="btn-primary py-3.5 px-7">
            Request Documentation
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
