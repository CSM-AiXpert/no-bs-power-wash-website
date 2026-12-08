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

/* Everything a visitor plans with, separate from the main nav. */
const planLinks = [
  { label: "Pricing", href: "/pricing" },
  { label: "Cleaning Planner", href: "/tools/exterior-cleaning-planner" },
  { label: "HOAs & Property Managers", href: "/commercial-hoa-property-management" },
  { label: "FAQ", href: "/faq" },
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const head = "on-slab font-mono text-[0.68rem] font-bold uppercase tracking-[0.22em] text-white";
const link = "on-slab inline-flex min-h-8 items-center text-sm text-chrome transition-colors duration-150 hover:text-white";

export default function Footer() {
  return (
    /* Almost clear glass: the wash streams stay visible underneath. */
    <footer className="glass-clear relative mt-16 overflow-hidden rounded-t-[2rem]">
      <div className="footer-outline-mark pointer-events-none absolute inset-0 z-0 flex items-center justify-center gap-[0.06em] whitespace-nowrap" aria-hidden="true">
        <span className="footer-outline-no">NO</span>
        <span className="footer-outline-bs">BS</span>
      </div>

      {/* One band: brand and contact bookend three short link columns.
          Phones get the brand row, then the link columns two-up. */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-7 px-5 pb-7 pt-9 sm:px-6 md:grid-cols-[1fr_1.2fr_1fr_1.5fr] md:gap-x-5 md:gap-y-8 lg:grid-cols-[1.35fr_0.8fr_1.05fr_0.95fr_1.15fr] lg:gap-x-8 lg:pt-12">
        <div className="col-span-2 md:col-span-4 md:flex md:items-end md:justify-between md:gap-8 lg:col-span-1 lg:block">
          <div>
          <div className="flex items-center gap-3">
            <Image src="/brand/nobs-logo.webp" alt="No BS Power Wash logo" width={48} height={48} className="h-12 w-auto" />
            <div>
              <p className="on-slab font-display text-[0.95rem] font-extrabold uppercase tracking-wide text-white">{site.name}</p>
              <p className="on-slab text-[0.68rem] font-bold uppercase tracking-[0.2em] text-electric">{site.tagline}</p>
            </div>
          </div>
          <p className="on-slab mt-3 max-w-xs text-sm leading-relaxed text-chrome">
            Pressure washing and soft washing for {site.areasLine}.
          </p>
          </div>
          <div className="mt-4 flex shrink-0 items-center gap-3">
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

        <nav aria-label="Footer">
          <p className={head}>Explore</p>
          <ul className="mt-3">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={head}>Plan a clean</p>
          <ul className="mt-3">
            {planLinks.map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <nav aria-label="Service areas" className="col-span-2 md:col-span-1">
          <p className={head}>
            <Link href="/service-areas" className="transition-colors duration-150 hover:text-electric">Service areas</Link>
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-4 md:block">
            {locations.map((l) => (
              <li key={l.slug}><Link href={`/service-areas/${l.slug}`} className={link}>{l.shortName}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-1">
          <p className={head}>Contact</p>
          <ul className="mt-3 text-sm">
            <li>
              <a href={site.phoneHref} className={`${link} gap-2`}>
                <Phone className="h-4 w-4 text-electric" aria-hidden="true" /> {site.phone}
                <span className="text-mist md:hidden lg:inline">call or text</span>
              </a>
            </li>
            <li>
              <a href={site.emailHref} className={`${link} gap-2 whitespace-nowrap`}>
                <Mail className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" /> {site.email}
              </a>
            </li>
          </ul>
          <Link href="/contact" className="btn-primary btn-sm mt-4">Get a Free Quote</Link>
        </div>
      </div>

      {/* legal and credit share one thin bar, kept clear of the Ask No BS button */}
      <div className="on-slab relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-1 py-3.5 pl-5 pr-24 text-xs text-chrome sm:gap-x-4 sm:pl-6 2xl:pr-6">
          <span>&copy; {new Date().getFullYear()} {site.name}</span>
          {legalLinks.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-6 items-center transition-colors duration-150 hover:text-white">{l.label}</Link>
          ))}
          <p className="w-full md:ml-auto md:w-auto">
            Web design by{" "}
            <a
              href="https://coastalsolutionsmedia.com"
              target="_blank"
              rel="noopener"
              className="font-semibold text-white underline decoration-electric/60 underline-offset-4 transition-colors hover:text-electric"
            >
              Coastal Solutions Media
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
