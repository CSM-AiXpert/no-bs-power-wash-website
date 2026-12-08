"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { nav, site } from "@/lib/data/site";
import { services } from "@/lib/data/services";

const linkCls =
  "on-slab text-sm font-semibold text-chrome transition-colors duration-200 hover:text-white hover:underline hover:decoration-electric hover:decoration-2 hover:underline-offset-8";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open && !servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, servicesOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* The glass lives on its own layer, not on <header>, so the dropdown
          and mobile sheet are not inside a backdrop root and blur for real. */}
      <div
        aria-hidden="true"
        className={`bar-glass pointer-events-none absolute inset-x-0 top-0 h-16 [--bar-alpha:0.46] [--bar-bright:0.86] transition-opacity duration-300 ${scrolled || open ? "opacity-100" : "opacity-0"}`}
      />
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <Image src="/brand/nobs-logo.webp" alt="No BS Power Wash logo" width={44} height={44} className="h-11 w-auto" priority />
          <span className="hidden sm:block md:hidden lg:block">
            <span className="on-slab block font-display text-sm font-extrabold uppercase tracking-wider text-white">No BS Power Wash</span>
            <span className="on-slab block text-[10px] font-bold uppercase tracking-[0.2em] text-electric">No Games. Just Clean.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label="Primary">
          {nav.map((n) =>
            n.label === "Services" ? (
              <div
                key={n.href}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onFocus={() => setServicesOpen(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
                }}
              >
                <Link href={n.href} className={`${linkCls} flex items-center gap-1`} aria-expanded={servicesOpen} aria-haspopup="true">
                  Services
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </Link>
                <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 ${servicesOpen ? "visible" : "invisible"}`}>
                  {/* opacity sits on the glass itself so the fade keeps the blur */}
                  <div
                    className={`glass-deep w-72 rounded-2xl p-2 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${servicesOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"}`}
                  >
                    {services.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${s.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="group/item relative z-[2] block rounded-xl px-4 py-2.5 transition-colors duration-150 hover:bg-white/[0.07]"
                      >
                        <span className="block text-sm font-bold text-white">{s.shortName}</span>
                        <span className="block text-xs text-mist group-hover/item:text-chrome">{s.tagline}</span>
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="relative z-[2] mt-1 block rounded-xl border-t border-white/10 px-4 py-2.5 text-sm font-bold text-electric hover:bg-white/[0.07]"
                    >
                      All services &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={n.href} href={n.href} className={linkCls}>
                {n.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <a href={site.phoneHref} className={`${linkCls} hidden items-center gap-2 lg:flex`}>
            <Phone className="h-4 w-4 text-electric" aria-hidden="true" />
            {site.phone}
          </a>
          <Link href="/contact" className="btn-primary btn-sm hidden whitespace-nowrap sm:inline-flex">
            Get a Free Quote
          </Link>
          <button
            className="glass flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-white md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="relative z-[2] h-5 w-5" /> : <Menu className="relative z-[2] h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="glass-deep mx-3 mt-2 overflow-hidden rounded-2xl [--g-alpha:0.86] [--g-blur:28px] md:hidden"
          aria-label="Mobile"
        >
          {/* the glass frame stays put; only this inner list scrolls, so the rim never scrolls away */}
          <div data-menu-scroll="" className="relative z-[2] max-h-[calc(100svh-6.5rem)] overflow-y-auto overscroll-contain px-4 pb-5 pt-1 [@media(max-height:760px)]:pb-48">
          {nav.map((n) => (
            <div key={n.href} className="relative z-[2]">
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-white/10 text-base font-semibold text-white transition-colors hover:text-electric"
              >
                {n.label}
              </Link>
              {n.label === "Services" && (
                <div className="grid grid-cols-2 gap-x-3 border-b border-white/10 pb-2 pl-3">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center text-[0.95rem] leading-tight text-chrome transition-colors hover:text-white"
                    >
                      {s.shortName}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="relative z-[2] mt-4 grid gap-2">
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
              Get a Free Quote
            </Link>
            <a href={site.phoneHref} className="btn-glass w-full">
              <Phone className="h-4 w-4 text-electric" aria-hidden="true" /> Call or text <span className="whitespace-nowrap">{site.phone}</span>
            </a>
          </div>
          </div>
        </nav>
      )}
    </header>
  );
}
