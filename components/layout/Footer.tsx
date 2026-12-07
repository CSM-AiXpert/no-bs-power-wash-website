import Link from "next/link";
import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import { nav, site } from "@/lib/data/site";
import { FacebookIcon, LinkedInIcon, NextdoorIcon, GoogleIcon } from "@/components/ui/SocialIcons";
import { locations } from "@/lib/data/locations";

const iconMap: Record<string, (p: { className?: string }) => React.ReactNode> = {
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  nextdoor: NextdoorIcon,
  google: GoogleIcon,
};

export default function Footer() {
  return (
    /* Almost clear glass: the wash streams stay visible underneath. */
    <footer className="glass-clear relative mt-16 overflow-hidden rounded-t-[2rem]">
      <div className="footer-outline-mark pointer-events-none absolute inset-0 z-0 flex items-center justify-center gap-[0.06em] whitespace-nowrap" aria-hidden="true">
        <span className="footer-outline-no">NO</span>
        <span className="footer-outline-bs">BS</span>
      </div>
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/brand/nobs-logo.webp" alt="No BS Power Wash logo" width={56} height={56} className="h-14 w-auto" />
            <div>
              <p className="on-slab font-display text-base font-extrabold uppercase tracking-wide text-white">{site.name}</p>
              <p className="on-slab text-xs font-bold uppercase tracking-[0.2em] text-electric">{site.tagline}</p>
            </div>
          </div>
          <p className="on-slab mt-4 max-w-xs text-sm leading-relaxed text-chrome">
            Professional pressure washing, power washing, and soft washing for {site.areasLine}.
          </p>
          <div className="mt-5 flex items-center gap-5">
            {site.socials.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`No BS Power Wash on ${s.label}`}
                  className="glass flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl">
                  <Icon className="relative z-[2] h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
        <div>
          <p className="on-slab font-display text-sm font-extrabold uppercase tracking-widest text-white">Explore</p>
          <ul className="mt-4 space-y-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="on-slab text-sm text-chrome transition-colors hover:text-white">{n.label}</Link>
              </li>
            ))}
            <li><Link href="/service-areas" className="on-slab text-sm text-chrome transition-colors hover:text-white">Service Areas</Link></li>
            <li><Link href="/pricing" className="on-slab text-sm text-chrome transition-colors hover:text-white">Pricing</Link></li>
            <li><Link href="/tools/exterior-cleaning-planner" className="on-slab text-sm text-chrome transition-colors hover:text-white">Cleaning Planner</Link></li>
            <li><Link href="/commercial-hoa-property-management" className="on-slab text-sm text-chrome transition-colors hover:text-white">HOAs &amp; Property Managers</Link></li>
            <li><Link href="/faq" className="on-slab text-sm text-chrome transition-colors hover:text-white">FAQ</Link></li>
            <li><Link href="/privacy" className="on-slab text-sm text-chrome transition-colors hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="on-slab text-sm text-chrome transition-colors hover:text-white">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
        <div>
          <p className="on-slab font-display text-sm font-extrabold uppercase tracking-widest text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={site.phoneHref} className="on-slab flex items-center gap-2 text-chrome transition-colors hover:text-white">
                <Phone className="h-4 w-4 text-electric" aria-hidden="true" /> {site.phone} <span className="text-chrome/80">(call or text)</span>
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="on-slab flex items-center gap-2 text-chrome transition-colors hover:text-white">
                <Mail className="h-4 w-4 text-electric" aria-hidden="true" /> {site.email}
              </a>
            </li>
          </ul>
          <Link href="/contact" className="btn-primary btn-sm mt-6">Get a Free Quote</Link>
        </div>
      </div>
      <div className="relative z-10 border-t border-white/10">
        <nav aria-label="Service areas" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <p className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-semibold uppercase tracking-[0.15em]">
            {locations.map((l) => (
              <Link key={l.slug} href={`/service-areas/${l.slug}`} className="on-slab text-chrome transition-colors hover:text-white">
                {l.shortName}
              </Link>
            ))}
          </p>
        </nav>
      </div>
      <div className="on-slab relative z-10 border-t border-white/10 py-5 text-center text-xs text-chrome">
        &copy; {new Date().getFullYear()} {site.name}. {site.tagline}
        <span className="mx-2 hidden text-white/30 sm:inline" aria-hidden="true">|</span>
        <span className="mt-1.5 block sm:mt-0 sm:inline">
        Web design by{" "}
        <a
          href="https://coastalsolutionsmedia.com"
          target="_blank"
          rel="noopener"
          className="font-semibold text-white underline decoration-electric/60 underline-offset-4 transition-colors hover:text-electric"
        >
          Coastal Solutions Media
        </a>
        </span>
      </div>
    </footer>
  );
}
