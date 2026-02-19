import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CryoFlux | Wholesale Refrigerant Gas Supplier — USA & Europe",
  description:
    "The refrigerant supply partner for serious HVAC operators. ISO-certified, EPA-compliant wholesale R-410A, R-22, R-134a, R-32 and more. Request a quote in 60 seconds.",
  alternates: { canonical: "https://www.cryoflux.com" },
};

/* ─── Reusable small components ─────────────────── */

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 flex-shrink-0 text-ice-500"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ─── Product card data ──────────────────────────── */
const products = [
  {
    code: "R-410A",
    name: "R-410A Refrigerant",
    desc: "The global standard for residential and commercial split-system air conditioning. High efficiency, zero ODP, widely available in cylinder and bulk.",
    tags: ["HFC", "AC Systems", "Zero ODP"],
    href: "/products/r410a",
    alt: "R-410A refrigerant cylinder — wholesale supply for commercial HVAC systems",
  },
  {
    code: "R-22",
    name: "R-22 Refrigerant",
    desc: "Reclaimed and recovered R-22 (Freon) for servicing legacy HVAC and refrigeration equipment still operating on HCFC systems.",
    tags: ["HCFC", "Legacy Systems", "Reclaimed"],
    href: "/products/r22",
    alt: "R-22 Freon refrigerant — reclaimed supply for legacy HVAC and refrigeration",
  },
  {
    code: "R-134a",
    name: "R-134a Refrigerant",
    desc: "The industry standard for automotive air conditioning, light commercial refrigeration, and transport refrigeration units.",
    tags: ["HFC", "Automotive", "Transport Refrigeration"],
    href: "/products/r134a",
    alt: "R-134a refrigerant — automotive and transport refrigeration applications",
  },
  {
    code: "R-32",
    name: "R-32 Refrigerant",
    desc: "Low-GWP HFC with superior energy efficiency. Rapidly replacing R-410A in new residential and light commercial AC systems globally.",
    tags: ["HFC", "Low GWP", "Next-Gen AC"],
    href: "/products/r32",
    alt: "R-32 low-GWP refrigerant — next-generation residential air conditioning",
  },
  {
    code: "R-404A",
    name: "R-404A Refrigerant",
    desc: "HFC blend formulated for medium- and low-temperature commercial refrigeration — supermarkets, food service, and cold storage.",
    tags: ["HFC Blend", "Commercial Refrigeration", "Cold Storage"],
    href: "/products/r404a",
    alt: "R-404A refrigerant — commercial refrigeration and cold storage applications",
  },
  {
    code: "R-507A",
    name: "R-507A Refrigerant",
    desc: "Azeotropic HFC blend for industrial low-temperature refrigeration and blast freezing. Excellent heat-transfer efficiency.",
    tags: ["HFC Blend", "Industrial", "Low Temp"],
    href: "/products/r507a",
    alt: "R-507A refrigerant — industrial low-temperature refrigeration and blast freezing",
  },
];

/* ─── Industry cards ────────────────────────────── */
const industries = [
  {
    title: "Commercial HVAC",
    desc: "Supplying contractors, distributors, and building managers with the refrigerants needed to keep commercial climate systems running at peak efficiency.",
    icon: "🏢",
    href: "/industries/commercial-hvac",
  },
  {
    title: "Industrial Refrigeration",
    desc: "Purpose-spec refrigerants for ammonia-cascade systems, process cooling, pharmaceutical cold storage, and large-scale industrial plants.",
    icon: "🏭",
    href: "/industries/industrial-refrigeration",
  },
  {
    title: "Cold Chain & Logistics",
    desc: "Reliable refrigerant supply for transport refrigeration units, warehousing, and food-safe cold chain operations across international routes.",
    icon: "🚛",
    href: "/industries/cold-chain",
  },
  {
    title: "Supermarket & Retail",
    desc: "High-volume supply contracts for supermarket chains and retail operators running multi-deck display cases and rack refrigeration systems.",
    icon: "🛒",
    href: "/industries/supermarket",
  },
];

/* ─── Testimonials ──────────────────────────────── */
const testimonials = [
  {
    quote: "We switched our entire distribution fleet to CryoFlux 3 years ago. Not a single shipment delay. Their documentation for EU customs is airtight — no surprises.",
    name: "Markus H.",
    role: "Procurement Director",
    company: "Nordic Cold Chain GmbH",
    country: "🇩🇪 Germany",
  },
  {
    quote: "As a multi-location HVAC contractor, consistency matters more than price. CryoFlux delivers the same cylinder spec every time, and their 24-hour quote turnaround keeps our projects on schedule.",
    name: "James C.",
    role: "Operations Manager",
    company: "SunState HVAC Services",
    country: "🇺🇸 Florida, USA",
  },
  {
    quote: "The R-32 supply agreement we structured with CryoFlux gave us a 12-month price lock. In this market, that kind of certainty is priceless.",
    name: "Sophie L.",
    role: "Supply Chain Manager",
    company: "Groupe Froid Express",
    country: "🇫🇷 France",
  },
];

/* ─── Stats ─────────────────────────────────────── */
const stats = [
  { value: "40+", label: "Countries served" },
  { value: "12+", label: "Years in operation" },
  { value: "2,400+", label: "Active client accounts" },
  { value: "98.4%", label: "On-time delivery rate" },
];

/* ─── Page Component ─────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════ */}
      <section
        className="relative min-h-[92vh] flex items-center overflow-hidden"
        aria-label="Hero — CryoFlux refrigerant gas supplier"
      >
        {/* Background gradient */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: "linear-gradient(135deg, #0d2c39 0%, #121f3e 55%, #1e4482 100%)",
          }}
          aria-hidden="true"
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 -z-10 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          aria-hidden="true"
        />

        {/* Hero content */}
        <div className="container-site w-full py-28 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left: Copy */}
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
                <span className="text-white/90 text-sm font-medium">ISO 9001 · ISO 14001 · EPA 608 Certified</span>
              </div>

              <h1 className="text-white mb-5" style={{ fontFamily: "var(--font-display)" }}>
                The refrigerant supply partner serious HVAC operators trust.
              </h1>

              <p className="text-white/75 text-lg lg:text-xl leading-relaxed mb-8 max-w-xl">
                Wholesale refrigerant gas — R-410A, R-22, R-134a, R-32, and more — delivered reliably to the USA, Europe, and beyond. Certified. Consistent. Competitively priced.
              </p>

              <ul className="space-y-3 mb-10" aria-label="Key benefits">
                {[
                  "Documented purity — certificate of analysis with every shipment",
                  "24-hour quote turnaround for any volume",
                  "Full compliance documentation for EPA & EU F-Gas regulations",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-white/80 text-base">
                    <CheckIcon />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/quote" className="btn-primary text-base py-3.5 px-7">
                  Request a Quote
                  <ArrowRight />
                </Link>
                <Link href="/products" className="btn-ghost text-base py-3.5 px-7">
                  Browse Products
                </Link>
              </div>

              {/* Trust micro-signals */}
              <div className="flex flex-wrap items-center gap-3 mt-8 pt-8 border-t border-white/10">
                {["2,400+ active clients", "40+ countries", "12+ years supply"].map((t) => (
                  <span key={t} className="text-white/55 text-sm flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-ice-400" aria-hidden="true" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Hero image placeholder */}
            <div className="hidden lg:block animate-fade-in animate-fade-in-delay-2">
              <div
                className="photo-placeholder aspect-[4/3] w-full rounded-3xl border-white/20"
                style={{ minHeight: "400px" }}
                role="img"
                aria-label="Photo placeholder: Industrial refrigerant cylinders in a modern warehouse facility — hero image"
              >
                <div className="text-center p-8">
                  <div className="text-5xl mb-4" aria-hidden="true">📷</div>
                  <p className="font-semibold text-slate-500 mb-1">Hero Image Placeholder</p>
                  <p className="text-slate-400 text-sm max-w-xs mx-auto">
                    Recommended: Professional photo of refrigerant cylinders in a clean industrial warehouse environment.
                  </p>
                  <p className="text-slate-400 text-xs mt-2 italic">
                    Alt text: "Industrial-grade refrigerant cylinders stacked in a certified CryoFlux warehouse facility"
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          TRUST BAR — Logos / Certifications
      ════════════════════════════════════════════ */}
      <section
        className="bg-white border-b border-slate-100 py-6"
        aria-label="Certifications and compliance standards"
      >
        <div className="container-site">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex-shrink-0">
              Certified & compliant:
            </span>
            {[
              { code: "ISO 9001:2015", desc: "Quality Management" },
              { code: "ISO 14001:2015", desc: "Environmental Mgmt" },
              { code: "EPA Section 608", desc: "US Refrigerant Handling" },
              { code: "EU F-Gas Regulation", desc: "European Compliance" },
              { code: "ASHRAE Listed", desc: "Industry Standards" },
            ].map((cert) => (
              <div key={cert.code} className="flex items-center gap-2 text-navy-800">
                <svg className="text-ice-500 flex-shrink-0" width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <div>
                  <span className="font-semibold text-sm">{cert.code}</span>
                  <span className="hidden sm:inline text-slate-500 text-xs ml-1">— {cert.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          PROBLEM AGITATION
      ════════════════════════════════════════════ */}
      <section className="section-py bg-slate-50" aria-label="Industry supply challenges">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Image placeholder */}
            <div>
              <div
                className="photo-placeholder aspect-[4/3] w-full rounded-3xl"
                role="img"
                aria-label="Photo placeholder: HVAC technician on a rooftop servicing a commercial air conditioning unit"
              >
                <div className="text-center p-8">
                  <div className="text-5xl mb-3" aria-hidden="true">📷</div>
                  <p className="font-semibold text-slate-500 mb-1">Section Image Placeholder</p>
                  <p className="text-slate-400 text-sm max-w-xs mx-auto">
                    Recommended: HVAC technician servicing a commercial rooftop unit.
                  </p>
                  <p className="text-slate-400 text-xs mt-2 italic">
                    Alt text: "HVAC technician checking refrigerant levels on a commercial rooftop air conditioning system"
                  </p>
                </div>
              </div>
            </div>

            {/* Copy */}
            <div>
              <p className="eyebrow mb-3">The problem with most suppliers</p>
              <h2 className="mb-5">
                Inconsistent supply costs you more than the refrigerant itself.
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Every time a shipment arrives late, off-spec, or without proper documentation, your technicians are idle, your clients are unhappy, and your project margins bleed. The real cost isn't the gas — it's the downtime.
              </p>
              <ul className="space-y-4 mb-8" aria-label="Common supply pain points">
                {[
                  { pain: "Shipment delays with no proactive communication", cost: "Idle technicians and missed project deadlines." },
                  { pain: "Off-spec refrigerant causing system damage", cost: "Warranty voids, compressor failures, liability exposure." },
                  { pain: "Missing EPA or EU F-Gas compliance documents", cost: "Import holds, fines, and regulatory non-compliance." },
                  { pain: "Inconsistent pricing with no volume commitment", cost: "Budget overruns and margin erosion on fixed-price contracts." },
                ].map((item) => (
                  <li key={item.pain} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5" aria-hidden="true">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 2l6 6M8 2L2 8" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900 text-sm">{item.pain}</p>
                      <p className="text-slate-500 text-sm mt-0.5">{item.cost}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/quote" className="btn-primary">
                Get a Reliable Supply Quote
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          STATS BAND
      ════════════════════════════════════════════ */}
      <section
        className="py-16 text-white"
        style={{ background: "linear-gradient(135deg, #1e4482 0%, #0d2c39 100%)" }}
        aria-label="CryoFlux by the numbers"
      >
        <div className="container-site">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-4xl lg:text-5xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-display)", color: "#7dd2e0" }}
                  aria-label={`${stat.value} ${stat.label}`}
                >
                  {stat.value}
                </div>
                <div className="text-white/65 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          PRODUCTS
      ════════════════════════════════════════════ */}
      <section className="section-py bg-white" aria-labelledby="products-heading">
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="eyebrow mb-3">Our product range</p>
            <h2 id="products-heading" className="mb-4">
              Every major refrigerant, <em>every specification.</em>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              From legacy HCFC systems to next-generation low-GWP HFOs, we maintain stock across the full refrigerant spectrum. Custom blends and bulk tank supply available on request.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {products.map((product) => (
              <article
                key={product.code}
                className="product-card group"
                aria-label={product.name}
              >
                {/* Product image placeholder */}
                <div
                  className="photo-placeholder aspect-[16/9] rounded-none border-0 border-b border-dashed border-slate-200 bg-gradient-to-br from-slate-50 to-ice-50"
                  role="img"
                  aria-label={product.alt}
                >
                  <div className="text-center p-6">
                    <span className="text-3xl font-bold text-navy-200 block mb-1" aria-hidden="true">{product.code}</span>
                    <p className="text-slate-400 text-xs italic">
                      Image placeholder<br/>{product.alt}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {product.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium bg-ice-50 text-ice-700 px-2 py-0.5 rounded-full border border-ice-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-navy-900 mb-2 text-xl">{product.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{product.desc}</p>
                  <Link
                    href={product.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ice-600 hover:text-ice-700 transition-colors group-hover:gap-2.5"
                    aria-label={`Learn more about ${product.name}`}
                  >
                    View specifications
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link href="/products" className="btn-secondary">
              View Full Product Catalogue
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          HOW IT WORKS
      ════════════════════════════════════════════ */}
      <section className="section-py bg-slate-50" aria-labelledby="how-heading">
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="eyebrow mb-3">Our process</p>
            <h2 id="how-heading" className="mb-4">From quote to delivery in 4 steps.</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">
              We've eliminated every unnecessary step. Most orders ship within 48–72 hours of quote approval.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Submit a Quote Request",
                desc: "Tell us the product, quantity, and destination. We respond within 24 business hours with a detailed commercial proposal.",
              },
              {
                step: "02",
                title: "Confirm & Arrange Payment",
                desc: "Approve the quote, select packaging (cylinder, IBC, or bulk), and confirm payment terms. Wire transfer, LC, and credit accounts available.",
              },
              {
                step: "03",
                title: "We Pack & Certify",
                desc: "Every shipment is tested against spec, issued a Certificate of Analysis, and prepared with complete customs and compliance documentation.",
              },
              {
                step: "04",
                title: "Tracked Door-to-Door Delivery",
                desc: "Real-time shipment tracking from our warehouse to your facility. Our logistics team handles all import/export documentation.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div
                  className="text-6xl font-bold mb-4 leading-none"
                  style={{ fontFamily: "var(--font-display)", color: "#e2e8f0" }}
                  aria-hidden="true"
                >
                  {item.step}
                </div>
                <h3 className="text-navy-900 mb-2 text-xl">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/quote" className="btn-primary">
              Start My Quote Now
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          INDUSTRIES
      ════════════════════════════════════════════ */}
      <section className="section-py bg-white" aria-labelledby="industries-heading">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="eyebrow mb-3">Who we serve</p>
              <h2 id="industries-heading" className="mb-5">
                Purpose-built supply for every refrigeration industry.
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Whether you're a national HVAC distributor, a third-party logistics provider managing a frozen food network, or an industrial plant engineer, your refrigerant supply requirements are different. We structure our supply programs to match.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {industries.map((ind) => (
                  <Link
                    key={ind.title}
                    href={ind.href}
                    className="group flex items-start gap-4 p-5 rounded-2xl bg-slate-50 hover:bg-ice-50 border border-slate-100 hover:border-ice-200 transition-all duration-200"
                    aria-label={`Learn about refrigerant supply for ${ind.title}`}
                  >
                    <span className="text-2xl" aria-hidden="true">{ind.icon}</span>
                    <div>
                      <h3 className="font-semibold text-navy-900 text-base mb-1 group-hover:text-ice-600 transition-colors">{ind.title}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">{ind.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link href="/industries" className="btn-secondary">
                All Industries We Serve
                <ArrowRight />
              </Link>
            </div>

            {/* Industries image placeholder */}
            <div>
              <div
                className="photo-placeholder aspect-square w-full rounded-3xl"
                style={{ maxHeight: "520px" }}
                role="img"
                aria-label="Photo placeholder: Collage of refrigerant industry applications — HVAC, cold chain trucks, supermarket refrigeration, industrial plant"
              >
                <div className="text-center p-8">
                  <div className="text-5xl mb-3" aria-hidden="true">📷</div>
                  <p className="font-semibold text-slate-500 mb-1">Industries Image Placeholder</p>
                  <p className="text-slate-400 text-sm max-w-xs mx-auto">
                    Recommended: Split image or collage showing HVAC, cold chain, industrial, and supermarket refrigeration applications.
                  </p>
                  <p className="text-slate-400 text-xs mt-2 italic">
                    Alt text: "Refrigerant gas applications — commercial HVAC units, refrigerated transport trucks, supermarket display cases, industrial refrigeration systems"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SOCIAL PROOF — Testimonials
      ════════════════════════════════════════════ */}
      <section
        className="section-py"
        style={{ background: "linear-gradient(135deg, #0d2c39 0%, #121f3e 100%)" }}
        aria-labelledby="testimonials-heading"
      >
        <div className="container-site">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3" style={{ color: "#7dd2e0" }}>Client testimonials</p>
            <h2 id="testimonials-heading" className="text-white mb-3">
              What our clients say.
            </h2>
            <p className="text-white/55 text-lg max-w-xl mx-auto">
              2,400+ active accounts across 40+ countries. Here's why they stay.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="bg-white/[0.06] border border-white/10 rounded-2xl p-7 hover:bg-white/[0.09] transition-colors"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <blockquote className="text-white/80 text-sm leading-relaxed mb-5">
                  <p>"{t.quote}"</p>
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  {/* Avatar placeholder */}
                  <div
                    className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/50 text-xs flex-shrink-0"
                    aria-hidden="true"
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-white/50 text-xs">{t.role}, {t.company}</div>
                    <div className="text-white/40 text-xs mt-0.5">{t.country}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          WHY CRYOFLUX — Value Props
      ════════════════════════════════════════════ */}
      <section className="section-py bg-white" aria-labelledby="why-heading">
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="eyebrow mb-3">Why CryoFlux</p>
            <h2 id="why-heading" className="mb-4">
              Not just a supplier. A supply program.
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              We engineer supply programs around your operation — not the other way around. Here's what that means in practice.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🔬",
                title: "Documented Purity — Every Batch",
                desc: "Every shipment ships with a Certificate of Analysis (CoA) confirming refrigerant grade, moisture content, non-condensable gas percentage, and purity ≥99.8%. No guesswork, no warranty risk.",
              },
              {
                icon: "⚖️",
                title: "Full Regulatory Compliance",
                desc: "Complete documentation for EPA Section 608 (USA), EU F-Gas Regulation, and all major import/export regimes. Our compliance team stays current so yours doesn't have to.",
              },
              {
                icon: "📦",
                title: "Flexible Packaging & Volume",
                desc: "From single cylinders to full tanker loads. We supply in 12-lb canisters, 30-lb cylinders, 125-lb cylinders, 1,000-lb totes, IBCs, and ISO bulk tanks.",
              },
              {
                icon: "🔒",
                title: "Supply Agreements & Price Lock",
                desc: "Protect your project budgets with quarterly or annual supply agreements that lock in volume pricing. Available to accounts with regular recurring demand.",
              },
              {
                icon: "🌍",
                title: "International Logistics Expertise",
                desc: "We handle all customs, hazmat shipping classifications, and last-mile delivery documentation for shipments to the USA, EU, UK, and 35+ additional countries.",
              },
              {
                icon: "🤝",
                title: "Dedicated Account Management",
                desc: "Every client above a threshold volume gets a named account manager. One point of contact. Consistent service. Proactive updates before you have to ask.",
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-start p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-card transition-all duration-300">
                <div className="text-3xl mb-4" aria-hidden="true">{item.icon}</div>
                <h3 className="text-navy-900 mb-2 text-xl">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          FAQ — Objection Handling
      ════════════════════════════════════════════ */}
      <section className="section-py bg-slate-50" aria-labelledby="faq-heading">
        <div className="container-site">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
            <div>
              <p className="eyebrow mb-3">FAQ</p>
              <h2 id="faq-heading" className="mb-5">
                Common questions, straightforward answers.
              </h2>
              <p className="text-slate-500 text-base leading-relaxed mb-6">
                Still have questions? Our supply team responds to all inquiries within 4 business hours.
              </p>
              <Link href="/contact" className="btn-secondary">
                Ask a Question
                <ArrowRight />
              </Link>
            </div>

            <div>
              <dl className="space-y-6">
                {[
                  {
                    q: "What is your minimum order quantity?",
                    a: "We supply from single cylinders upward. There is no formal minimum — though larger orders attract better pricing. We work with everyone from independent HVAC technicians to national distributors placing full pallet and tanker orders.",
                  },
                  {
                    q: "How quickly can you ship after order confirmation?",
                    a: "Standard in-stock products ship within 24–48 business hours of payment confirmation. Bulk or custom blend orders typically ship within 3–5 business days. We provide tracking from dispatch.",
                  },
                  {
                    q: "Can you supply the documentation required for EPA and EU F-Gas compliance?",
                    a: "Yes. Every shipment includes a Certificate of Analysis, Safety Data Sheet (SDS/MSDS), and where applicable, F-Gas certificates, EPA 608 compliance statements, and customs documentation for the destination country.",
                  },
                  {
                    q: "Do you offer price lock or supply agreements?",
                    a: "Yes. Clients with predictable recurring demand can access quarterly or annual supply agreements that lock in volume pricing. This protects your project margins against market volatility. Contact our team to discuss.",
                  },
                  {
                    q: "How is refrigerant purity verified?",
                    a: "All products are tested to AHRI 700 standards (or equivalent) at our certified facility before dispatch. Purity is verified at ≥99.8% with testing for moisture, acidity, and non-condensable gases. The CoA is included with every shipment.",
                  },
                  {
                    q: "Can you deliver directly to job sites or do shipments go to a central warehouse?",
                    a: "We can ship to any commercial address. For hazardous goods compliance, we cannot ship to residential addresses. Job-site delivery is standard for larger orders, subject to safe unloading infrastructure.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-slate-200 pb-6 last:border-0 last:pb-0">
                    <dt className="font-semibold text-navy-900 mb-2">{item.q}</dt>
                    <dd className="text-slate-500 text-sm leading-relaxed">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          FINAL CTA SECTION
      ════════════════════════════════════════════ */}
      <section
        className="section-py"
        style={{ background: "linear-gradient(135deg, #1e4482 0%, #0d2c39 100%)" }}
        aria-labelledby="cta-heading"
      >
        <div className="container-site text-center">
          <p className="eyebrow mb-4" style={{ color: "#7dd2e0" }}>Ready to get started?</p>
          <h2 id="cta-heading" className="text-white mb-5 max-w-3xl mx-auto">
            Get a wholesale refrigerant quote in under 60 seconds.
          </h2>
          <p className="text-white/65 text-lg max-w-2xl mx-auto mb-10">
            Tell us what you need. We'll send a detailed commercial proposal — including pricing, lead times, and compliance documentation — within 24 hours. No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link href="/quote" className="btn-primary py-4 px-8 text-base">
              Request My Quote Now
              <ArrowRight />
            </Link>
            <Link href="/contact" className="btn-ghost py-4 px-8 text-base">
              Speak to Our Team
            </Link>
          </div>
          {/* Risk reversal */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-white/45 text-sm">
            {[
              "No commitment required",
              "24-hour response guaranteed",
              "ISO-certified supply",
              "Compliance docs included",
            ].map((trust) => (
              <span key={trust} className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5 text-green-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                </svg>
                {trust}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
