import Link from "next/link";

const productLinks = [
  { label: "R-410A Refrigerant", href: "/products/r410a" },
  { label: "R-22 Refrigerant", href: "/products/r22" },
  { label: "R-404A Refrigerant", href: "/products/r404a" },
  { label: "R-134a Refrigerant", href: "/products/r134a" },
  { label: "R-32 Refrigerant", href: "/products/r32" },
  { label: "R-507A Refrigerant", href: "/products/r507a" },
  { label: "All Products", href: "/products" },
];

const industryLinks = [
  { label: "Commercial HVAC", href: "/industries/commercial-hvac" },
  { label: "Industrial Refrigeration", href: "/industries/industrial-refrigeration" },
  { label: "Automotive A/C", href: "/industries/automotive" },
  { label: "Cold Chain & Logistics", href: "/industries/cold-chain" },
  { label: "Supermarket & Retail", href: "/industries/supermarket" },
  { label: "All Industries", href: "/industries" },
];

const companyLinks = [
  { label: "About CryoFlux", href: "/about" },
  { label: "Certifications", href: "/about#certifications" },
  { label: "Resources & SDS", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
  { label: "Get a Quote", href: "/quote" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300" aria-label="Site footer">

      {/* CTA Band */}
      <div className="bg-gradient-to-r from-ice-700 to-navy-900">
        <div className="container-site py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-white font-display text-2xl lg:text-3xl mb-2" style={{ fontFamily: "var(--font-display)" }}>
                Ready to secure your refrigerant supply?
              </h2>
              <p className="text-white/75 text-base max-w-xl">
                Talk to our international supply team — most quotes delivered within 24 hours.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link href="/quote" className="btn-primary whitespace-nowrap">
                Request a Quote
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link href="/contact" className="btn-ghost whitespace-nowrap">
                Speak to an Expert
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-5" aria-label="CryoFlux homepage">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #2598ae, #2455a0)" }}
                aria-hidden="true"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M9 1 L9 17 M1 9 L17 9 M3.5 3.5 L14.5 14.5 M14.5 3.5 L3.5 14.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-bold text-xl text-white" style={{ fontFamily: "var(--font-display)" }}>
                CryoFlux
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              Global wholesale refrigerant gas supplier. ISO-certified. Serving HVAC contractors, distributors, and industrial operators across 40+ countries.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <svg className="mt-0.5 flex-shrink-0 text-ice-400" width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
                <span className="text-slate-400">Operations: USA · Europe · Asia</span>
              </div>
              <div className="flex items-start gap-2">
                <svg className="mt-0.5 flex-shrink-0 text-ice-400" width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </svg>
                <a href="tel:+1-800-CRYOFLUX" className="text-slate-400 hover:text-white transition-colors">
                  +1 800 CRYOFLUX
                </a>
              </div>
              <div className="flex items-start gap-2">
                <svg className="mt-0.5 flex-shrink-0 text-ice-400" width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
                <a href="mailto:supply@cryoflux.com" className="text-slate-400 hover:text-white transition-colors">
                  supply@cryoflux.com
                </a>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Products</h3>
            <ul className="space-y-2" role="list">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Industries</h3>
            <ul className="space-y-2" role="list">
              {industryLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Company</h3>
            <ul className="space-y-2 mb-6" role="list">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Certifications badges */}
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Certifications</p>
              <div className="flex flex-wrap gap-2">
                {["ISO 9001", "ISO 14001", "EPA 608", "F-Gas"].map((cert) => (
                  <span
                    key={cert}
                    className="text-xs font-semibold px-2 py-1 rounded border border-slate-600 text-slate-400"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="container-site py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CryoFlux International Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Use</Link>
            <Link href="/sds" className="hover:text-slate-300 transition-colors">Safety Data Sheets</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
