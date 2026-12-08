import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DroneClip from "@/components/ui/DroneClip";
import { site } from "@/lib/data/site";

/*
  The breath after the wash: real aerial footage of a No BS job, slowed to
  half speed, letterboxed wide on desktop and framed tall on phones. One line
  of copy, and it is the company's own promise (see About: the person who
  quotes the job is the one who shows up to do it).
*/
export default function DroneBand() {
  return (
    <section aria-labelledby="aerial-title" className="band relative isolate my-16 overflow-hidden">
      <div className="relative aspect-[3/4] max-h-[82svh] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
        <DroneClip name="aerial-property" wide className="absolute inset-0 -z-10 h-full w-full object-cover" />
        {/* scrim only where the copy sits: bottom and left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(5_7_10/0.86)_0%,rgb(5_7_10/0.62)_32%,rgb(5_7_10/0.2)_56%,rgb(5_7_10/0)_70%)] sm:bg-[linear-gradient(0deg,rgb(5_7_10/0.86)_0%,rgb(5_7_10/0.64)_40%,rgb(5_7_10/0.24)_66%,rgb(5_7_10/0)_84%),linear-gradient(90deg,rgb(5_7_10/0.42)_0%,rgb(5_7_10/0)_70%)] lg:bg-[linear-gradient(0deg,rgb(5_7_10/0.78)_0%,rgb(5_7_10/0.3)_40%,rgb(5_7_10/0)_62%),linear-gradient(90deg,rgb(5_7_10/0.72)_0%,rgb(5_7_10/0.42)_34%,rgb(5_7_10/0)_60%)]"
        />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 lg:p-14">
          <h2 id="aerial-title" className="on-slab max-w-2xl font-display text-[clamp(1.85rem,4.4vw,3.6rem)] font-extrabold leading-[1.04] tracking-[-0.02em] text-white text-balance">
            The person who quotes the job is the one <span className="text-electric">who shows up.</span>
          </h2>
          <p className="on-slab mt-4 max-w-xl text-base leading-relaxed text-chrome sm:text-lg">
            Owner-operated out of Bluffton. Call or text {site.phone} and you reach Bob.
          </p>
          <Link href="/about" className="btn-glass btn-sm mt-6">
            Meet the company <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
