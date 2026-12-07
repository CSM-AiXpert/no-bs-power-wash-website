import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="relative isolate mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-5 pt-16 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_50%_50%,rgba(5,7,10,0.7),rgba(5,7,10,0)_75%)]" />
      <p className="font-hero on-slab text-[clamp(5rem,16vw,9rem)] leading-none text-signal">404</p>
      <h1 className="font-hero on-slab mt-4 text-[clamp(2rem,5vw,3.25rem)] leading-[0.95] text-white text-balance">
        This page is dirt-free. <span className="text-electric">It also doesn&rsquo;t exist.</span>
      </h1>
      <p className="on-slab mt-4 text-lg text-chrome">The link may be old or mistyped. Let&rsquo;s get you back to something clean.</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">Back to home</Link>
        <Link href="/contact" className="btn-glass">Get a Free Quote</Link>
      </div>
      <nav aria-label="Popular pages" className="mt-8 flex flex-wrap justify-center gap-2">
        <Link href="/services" className="chip px-4 py-2.5">Services</Link>
        <Link href="/pricing" className="chip px-4 py-2.5">Pricing</Link>
        <Link href="/service-areas" className="chip px-4 py-2.5">Service areas</Link>
        <Link href="/blog" className="chip px-4 py-2.5">Insights</Link>
        <Link href="/faq" className="chip px-4 py-2.5">FAQ</Link>
      </nav>
    </section>
  );
}
