import { ShieldCheck } from "lucide-react";
import { communities } from "@/lib/data/communities";

/** Always-visible community trust ticker. Names only, no town labels. */
export default function StickyCommunities() {
  const row = [...communities, ...communities];

  return (
    <aside
      className="bar-glass bar-glass--top fixed inset-x-0 bottom-0 z-[80] h-[46px] overflow-hidden [--bar-alpha:0.5]"
      aria-label="Communities that trust No BS"
    >
      <div className="flex h-full items-center">
        <div className="relative z-10 flex h-full shrink-0 items-center gap-2 border-r border-white/12 px-3 sm:px-5">
          <ShieldCheck className="h-4 w-4 text-signal-ink" aria-hidden="true" />
          <span className="hidden whitespace-nowrap font-mono-hud text-[10px] font-bold uppercase tracking-[.16em] text-white sm:block">Communities that trust No BS</span>
          <span className="whitespace-nowrap font-mono-hud text-[10px] font-bold uppercase tracking-[.16em] text-white sm:hidden">Trusted locally</span>
        </div>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_2.5rem,#000_calc(100%-2.5rem),transparent)]">
          <div className="community-marquee flex w-max items-center gap-8 pl-8">
            {row.map((c, i) => (
              <span key={`${c.name}-${i}`} className="whitespace-nowrap font-mono-hud text-[10px] font-bold uppercase tracking-[.15em] text-white/90">
                <span className="mr-3 text-electric" aria-hidden="true">◆</span>{c.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
