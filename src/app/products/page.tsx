import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Wholesale Refrigerant Gas Products — R-410A, R-22, R-134a, R-32 & More",
  description:
    "Full catalogue of wholesale refrigerant gases for HVAC, commercial refrigeration, and industrial applications. ISO-certified supply with Certificate of Analysis. USA & Europe delivery.",
  alternates: { canonical: "https://www.cryoflux.com/products" },
  openGraph: {
    title: "Wholesale Refrigerant Products — CryoFlux",
    description: "R-410A, R-22, R-134a, R-32, R-404A, R-507A and HFO blends. Wholesale supply with full compliance documentation.",
    url: "https://www.cryoflux.com/products",
  },
};

const products = [
  {
    code: "R-410A",
    name: "R-410A Refrigerant",
    type: "HFC Blend",
    gwp: "2,088",
    odp: "0",
    boilingPoint: "−51.6°C / −60.9°F",
    applications: ["Residential AC", "Commercial Split Systems", "Heat Pumps"],
    available: ["12-lb cylinder", "25-lb cylinder", "125-lb cylinder", "Bulk tank"],
    desc: "R-410A is the dominant refrigerant for residential and commercial air conditioning globally. It operates at higher pressures than R-22, enabling more efficient heat transfer. Zero ozone depletion potential. CryoFlux supplies R-410A in multiple cylinder sizes with purity ≥99.8% verified by CoA.",
    href: "/products/r410a",
    alt: "R-410A refrigerant cylinders — wholesale supply for residential and commercial HVAC systems",
    featured: true,
  },
  {
    code: "R-22",
    name: "R-22 Refrigerant (Freon)",
    type: "HCFC",
    gwp: "1,810",
    odp: "0.055",
    boilingPoint: "−40.8°C / −41.4°F",
    applications: ["Legacy AC Systems", "Commercial Refrigeration", "Heat Pumps (legacy)"],
    available: ["30-lb cylinder", "125-lb cylinder", "Reclaimed cylinder"],
    desc: "R-22 production has been phased out under the Montreal Protocol, but hundreds of millions of legacy HVAC and refrigeration systems worldwide still operate on R-22. CryoFlux sources reclaimed and recovered R-22 to maintain supply for servicing these systems. All supply is reclaimed-grade, EPA-compliant.",
    href: "/products/r22",
    alt: "R-22 Freon refrigerant — reclaimed supply for legacy HVAC and refrigeration equipment",
    featured: false,
  },
  {
    code: "R-134a",
    name: "R-134a Refrigerant",
    type: "HFC",
    gwp: "1,430",
    odp: "0",
    boilingPoint: "−26.3°C / −15.3°F",
    applications: ["Automotive A/C", "Transport Refrigeration", "Light Commercial Refrigeration", "Vending Machines"],
    available: ["30-lb cylinder", "125-lb cylinder", "Drum", "ISO bulk tank"],
    desc: "R-134a is the established standard for automotive air conditioning and is widely used in transport refrigeration units (TRUs), vending machines, and light commercial refrigerators. Its zero ODP makes it a clean choice for transitional applications. Global supply available.",
    href: "/products/r134a",
    alt: "R-134a refrigerant — automotive air conditioning and transport refrigeration supply",
    featured: true,
  },
  {
    code: "R-32",
    name: "R-32 Refrigerant",
    type: "HFC",
    gwp: "675",
    odp: "0",
    boilingPoint: "−51.7°C / −61.1°F",
    applications: ["Residential Mini-Splits", "Light Commercial AC", "Heat Pumps"],
    available: ["11-lb cylinder", "25-lb cylinder", "125-lb cylinder"],
    desc: "R-32 is rapidly replacing R-410A in new residential and light commercial air conditioners due to its significantly lower GWP (675 vs 2,088) and superior energy efficiency — up to 10% more efficient than R-410A systems. Leading manufacturers including Daikin, Mitsubishi, and Fujitsu have standardized on R-32 for new product lines.",
    href: "/products/r32",
    alt: "R-32 low-GWP refrigerant for residential and commercial air conditioning systems",
    featured: true,
  },
  {
    code: "R-404A",
    name: "R-404A Refrigerant",
    type: "HFC Blend",
    gwp: "3,922",
    odp: "0",
    boilingPoint: "−46.6°C / −51.9°F",
    applications: ["Supermarket Display Cases", "Walk-In Coolers", "Food Service Refrigeration", "Ice Machines"],
    available: ["24-lb cylinder", "125-lb cylinder", "1,080-lb drum"],
    desc: "R-404A is an HFC blend specifically formulated for medium- and low-temperature commercial refrigeration. It is widely used in supermarket rack systems, convenience store display cases, and food service equipment. CryoFlux maintains consistent in-stock supply for high-volume commercial refrigeration operators.",
    href: "/products/r404a",
    alt: "R-404A refrigerant — commercial refrigeration supply for supermarkets and food service",
    featured: false,
  },
  {
    code: "R-507A",
    name: "R-507A Refrigerant",
    type: "HFC Azeotropic Blend",
    gwp: "3,985",
    odp: "0",
    boilingPoint: "−46.7°C / −52.1°F",
    applications: ["Industrial Refrigeration", "Blast Freezers", "Low-Temperature Cold Storage", "Marine Refrigeration"],
    available: ["125-lb cylinder", "1,080-lb drum"],
    desc: "R-507A is an azeotropic HFC blend that behaves like a single-component refrigerant, making it especially suited to industrial low-temperature refrigeration and blast freezing applications. Its consistent composition across temperature ranges makes it a preferred choice for demanding industrial processes.",
    href: "/products/r507a",
    alt: "R-507A refrigerant — industrial blast freezing and low-temperature cold storage supply",
    featured: false,
  },
  {
    code: "R-407C",
    name: "R-407C Refrigerant",
    type: "HFC Blend",
    gwp: "1,774",
    odp: "0",
    boilingPoint: "−43.6°C / −46.5°F",
    applications: ["Commercial AC", "Chillers", "R-22 Retrofit Applications"],
    available: ["25-lb cylinder", "125-lb cylinder"],
    desc: "R-407C is an HFC blend designed as a drop-in replacement for R-22 in air conditioning and chiller applications, without system hardware changes. Widely used in Europe and Asia as an R-22 phase-out transition refrigerant for commercial AC systems.",
    href: "/products/r407c",
    alt: "R-407C refrigerant — R-22 retrofit solution for commercial air conditioning and chillers",
    featured: false,
  },
  {
    code: "R-448A",
    name: "R-448A Refrigerant (Solstice N40)",
    type: "HFO/HFC Blend",
    gwp: "1,273",
    odp: "0",
    boilingPoint: "−45.8°C / −50.4°F",
    applications: ["Supermarket Retrofits", "Medium-Temp Commercial Refrigeration", "R-404A Replacement"],
    available: ["25-lb cylinder", "125-lb cylinder"],
    desc: "R-448A is a lower-GWP replacement for R-404A and R-507A in medium- and low-temperature commercial refrigeration. It is one of the preferred transitional refrigerants under EU F-Gas Regulation Phase-Down requirements for supermarket operators seeking to reduce their refrigerant GWP footprint.",
    href: "/products/r448a",
    alt: "R-448A HFO refrigerant — lower GWP alternative to R-404A for supermarket refrigeration",
    featured: false,
  },
];

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function ProductsPage() {
  return (
    <>
      {/* ── Page Header ──────────────────────────── */}
      <section
        className="relative pt-32 pb-16 lg:pt-40 lg:pb-20"
        style={{ background: "linear-gradient(135deg, #121f3e 0%, #1e4482 100%)" }}
        aria-label="Products page header"
      >
        <div className="container-site">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li><Link href="/" className="hover:text-white/80 transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white/80">Products</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <p className="eyebrow mb-3" style={{ color: "#7dd2e0" }}>Product catalogue</p>
            <h1 className="text-white mb-5">
              Wholesale refrigerant gas for every application.
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              From R-22 servicing legacy systems to R-32 and HFO blends for next-generation equipment, we maintain in-stock supply across the full refrigerant spectrum. Every product ships with a Certificate of Analysis.
            </p>
            <Link href="/quote" className="btn-primary">
              Request a Quote
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Compliance strip ─────────────────────── */}
      <div className="bg-ice-700 text-white">
        <div className="container-site py-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
            <span className="font-semibold">All products include:</span>
            {["Certificate of Analysis (CoA)", "Safety Data Sheet (SDS/MSDS)", "EPA & EU F-Gas compliance docs on request", "Hazmat shipping classification"].map((item) => (
              <span key={item} className="flex items-center gap-1.5 text-white/80">
                <svg className="w-3.5 h-3.5 text-white/60" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Products Grid ─────────────────────────── */}
      <section className="section-py bg-white" aria-label="Refrigerant product listings">
        <div className="container-site">

          {/* Featured products */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
              High-Demand Products
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
              {products.filter(p => p.featured).map((product) => (
                <article
                  key={product.code}
                  className="product-card flex flex-col lg:flex-row overflow-hidden"
                  aria-label={product.name}
                >
                  {/* Image placeholder */}
                  <div
                    className="photo-placeholder lg:w-52 flex-shrink-0 rounded-none border-0 lg:border-r border-b lg:border-b-0 border-dashed border-slate-200 min-h-[180px]"
                    role="img"
                    aria-label={product.alt}
                  >
                    <div className="text-center p-4">
                      <span className="text-2xl font-bold text-navy-200 block mb-1">{product.code}</span>
                      <p className="text-slate-400 text-xs italic max-w-[120px] mx-auto">{product.alt}</p>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        <span className="text-xs font-semibold bg-ice-100 text-ice-700 px-2 py-0.5 rounded-full">{product.type}</span>
                        <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">GWP: {product.gwp}</span>
                        <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">ODP: {product.odp}</span>
                      </div>
                      <h3 className="text-navy-900 mb-2 text-xl">{product.name}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-3">{product.desc}</p>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {product.applications.map(app => (
                          <span key={app} className="text-xs bg-slate-50 text-slate-600 border border-slate-200 px-2 py-0.5 rounded">{app}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Link href="/quote" className="btn-primary text-sm py-2 px-4">
                        Get a Quote
                      </Link>
                      <Link href={product.href} className="text-sm font-semibold text-ice-600 hover:text-ice-700 flex items-center gap-1 transition-colors">
                        Full specs <ArrowRight />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* All products */}
          <div>
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">
              Full Product Range
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <article
                  key={`all-${product.code}`}
                  className="product-card group"
                  aria-label={product.name}
                >
                  {/* Image placeholder */}
                  <div
                    className="photo-placeholder aspect-[16/9] rounded-none border-0 border-b border-dashed border-slate-200"
                    role="img"
                    aria-label={product.alt}
                  >
                    <div className="text-center p-4">
                      <span className="text-3xl font-bold text-navy-100 block mb-1">{product.code}</span>
                      <p className="text-slate-400 text-xs italic">{product.alt}</p>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      <span className="text-xs font-semibold bg-ice-50 text-ice-700 px-2 py-0.5 rounded-full border border-ice-100">{product.type}</span>
                      <span className="text-xs bg-slate-50 text-slate-500 px-2 py-0.5 rounded-full border border-slate-100">GWP {product.gwp}</span>
                    </div>
                    <h3 className="text-navy-900 mb-1.5 text-lg">{product.name}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-3 line-clamp-3">{product.desc}</p>

                    {/* Spec strip */}
                    <div className="grid grid-cols-2 gap-2 mb-4 p-3 bg-slate-50 rounded-xl">
                      <div>
                        <p className="text-xs text-slate-400 mb-0.5">Boiling point</p>
                        <p className="text-xs font-semibold text-navy-800">{product.boilingPoint}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-0.5">ODP</p>
                        <p className="text-xs font-semibold text-navy-800">{product.odp}</p>
                      </div>
                    </div>

                    {/* Available formats */}
                    <div className="mb-4">
                      <p className="text-xs text-slate-400 font-medium mb-1.5">Available in:</p>
                      <div className="flex flex-wrap gap-1">
                        {product.available.map(av => (
                          <span key={av} className="text-xs bg-white border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded">{av}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <Link href="/quote" className="text-sm font-semibold text-accent hover:text-accent-hover flex items-center gap-1 transition-colors">
                        Request Quote <ArrowRight />
                      </Link>
                      <Link href={product.href} className="text-xs text-slate-400 hover:text-navy-600 transition-colors">
                        Full specs →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Custom blends note */}
          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-ice-50 to-navy-50 border border-ice-100">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <h3 className="text-navy-900 mb-1">Don't see what you need?</h3>
                <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">
                  We supply a broad range of additional refrigerants including ammonia (R-717), CO₂ (R-744), propane (R-290), isobutane (R-600a), and custom HFO/HFC blends. Contact our team with your specification.
                </p>
              </div>
              <Link href="/contact" className="btn-secondary whitespace-nowrap flex-shrink-0">
                Discuss Your Requirements
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section
        className="section-py-sm"
        style={{ background: "linear-gradient(135deg, #1e4482 0%, #0d2c39 100%)" }}
        aria-label="Get a quote CTA"
      >
        <div className="container-site text-center">
          <h2 className="text-white mb-4">Ready to place an order?</h2>
          <p className="text-white/65 text-lg mb-8 max-w-xl mx-auto">
            Submit your requirements and we'll return a detailed commercial quote within 24 hours.
          </p>
          <Link href="/quote" className="btn-primary py-4 px-8">
            Get a Free Quote — 24hr Response
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
