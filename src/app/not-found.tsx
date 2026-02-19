import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found — CryoFlux",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section
      className="min-h-screen flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #121f3e 0%, #0d2c39 100%)" }}
      aria-label="Page not found"
    >
      <div className="container-site text-center py-20">
        <div
          className="text-8xl font-bold mb-4"
          style={{ fontFamily: "var(--font-display)", color: "#2598ae" }}
          aria-hidden="true"
        >
          404
        </div>
        <h1 className="text-white text-3xl mb-4">Page not found.</h1>
        <p className="text-white/60 text-lg mb-10 max-w-lg mx-auto">
          The page you're looking for has moved, been removed, or doesn't exist. Let's get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/" className="btn-primary py-3.5 px-7">
            Back to Home
          </Link>
          <Link href="/products" className="btn-ghost py-3.5 px-7">
            View Products
          </Link>
          <Link href="/contact" className="btn-ghost py-3.5 px-7">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
