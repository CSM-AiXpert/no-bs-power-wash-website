import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import QuoteForm from "@/components/ui/QuoteForm";
import { Phone, Mail, MapPin, MessageSquareText, FileWarning, Camera, KeyRound, Gift, Check } from "lucide-react";
import { site } from "@/lib/data/site";
import { locations } from "@/lib/data/locations";
import { FacebookIcon, LinkedInIcon, NextdoorIcon, GoogleIcon } from "@/components/ui/SocialIcons";
import { pageMeta, BUSINESS_ID, abs, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Get a Free Pressure Washing Quote in Bluffton SC",
  description:
    "Request a free exterior cleaning quote from No BS Power Wash. Call or text 843-321-9345, send photos, or use the form. Bluffton, Hilton Head Island, and Beaufort SC.",
  path: "/contact",
  image: "/og/page-contact.jpg",
});

const tile = "glass lift flex items-center gap-4 rounded-2xl p-5";
const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;
const sms = (body: string) => `${site.smsHref}?&body=${encodeURIComponent(body)}`;

const lanes = [
  {
    icon: FileWarning,
    title: "I got an HOA letter",
    body: "Text the deadline and what the letter calls out. You get a real date back.",
    text: "Hi Bob, I got an HOA letter. Deadline is: ___. Address: ___. The letter mentions: ___.",
  },
  {
    icon: Camera,
    title: "I am listing a home",
    body: "Text the photo date and the address. We schedule backward from the shoot.",
    text: "Hi Bob, I have a listing that needs exterior cleaning. Photo date: ___. Address: ___.",
  },
  {
    icon: KeyRound,
    title: "I manage a rental",
    body: "Text the property and your next turnover window. We fit between guests.",
    text: "Hi Bob, I manage a rental. Address: ___. Next open window between guests: ___.",
  },
  {
    icon: MessageSquareText,
    title: "Just a quote",
    body: "Text a couple of photos and what you want cleaned. That is all we need to start.",
    text: "Hi Bob, I would like a quote. Address or town: ___. I want cleaned: ___. Photos attached.",
  },
];

const include = [
  "The address, or at least the town and neighborhood",
  "What you want cleaned: house, roof, driveway, porch, fence, deck",
  "Two or three photos of the worst areas, taken from a few steps back",
  "Any deadline: HOA letter, listing photos, guest check-in, a party",
  "Gate or access instructions, and whether an outdoor spigot works",
];

const steps = [
  ["You reach out", "Call, text, email, or send the form. Texting photos is the fastest way to a number."],
  ["Bob answers", "You hear back from the owner, not a call center, with questions if anything is unclear."],
  ["One firm number", "A straight price with the method for each surface spelled out. No hourly meter and no add-ons at the end."],
  ["We schedule and clean", "A real date, the right method on every surface, and plants protected the whole time."],
  ["Walkthrough", "We walk the job with you when you are home. If anything is not right, we make it right."],
];

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: abs("/contact"),
    name: "Get a free quote from No BS Power Wash",
    mainEntity: { "@id": BUSINESS_ID },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Contact", path: "/contact" }])) }} />
      <section className="relative isolate mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-6 sm:pt-36">
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 -z-10" />
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="eyebrow on-slab">Free quote</p>
            <h1 className="font-hero on-slab mt-3 text-[clamp(2.75rem,6vw,5rem)] leading-[0.9] text-white text-balance">
              Get a straight answer <span className="text-electric">on your clean.</span>
            </h1>
            <p className="on-slab mt-6 max-w-lg text-lg leading-relaxed text-chrome sm:text-xl">
              Tell us what you are looking at. We will tell you what it takes, what it costs, and when we can do it. No pressure, no games.
            </p>
            <div className="mt-10 space-y-4">
              <a href={site.phoneHref} data-sc-in="" className={tile}>
                <span className="relative z-[2] flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-electric/12 ring-1 ring-electric/35">
                  <Phone className="h-5 w-5 text-electric" aria-hidden="true" />
                </span>
                <span className="relative z-[2]">
                  <span className="block font-display text-lg font-extrabold text-white">Call or text {site.phone}</span>
                  <span className="block text-sm text-chrome">Fastest way to reach Bob</span>
                </span>
              </a>
              <a href={site.emailHref} data-sc-in="" style={d(70)} className={tile}>
                <span className="relative z-[2] flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-electric/12 ring-1 ring-electric/35">
                  <Mail className="h-5 w-5 text-electric" aria-hidden="true" />
                </span>
                <span className="relative z-[2] min-w-0">
                  <span className="block break-words font-display text-lg font-extrabold text-white">{site.email}</span>
                  <span className="block text-sm text-chrome">Photos of the problem area welcome</span>
                </span>
              </a>
              <div data-sc-in="" style={d(140)} className="glass flex items-center gap-4 rounded-2xl p-5">
                <span className="relative z-[2] flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-signal/12 ring-1 ring-signal/40">
                  <MapPin className="h-5 w-5 text-signal-ink" aria-hidden="true" />
                </span>
                <span className="relative z-[2]">
                  <span className="block font-display text-lg font-extrabold text-white">{site.areas.join(" · ")}</span>
                  <span className="block text-sm text-chrome">And nearby Lowcountry communities</span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {site.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`No BS Power Wash on ${s.label}`}
                    className="glass flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl"
                  >
                    {s.icon === "facebook" && <FacebookIcon className="relative z-[2] h-5 w-5" />}
                    {s.icon === "nextdoor" && <NextdoorIcon className="relative z-[2] h-5 w-5" />}
                    {s.icon === "linkedin" && <LinkedInIcon className="relative z-[2] h-5 w-5" />}
                    {s.icon === "google" && <GoogleIcon className="relative z-[2] h-5 w-5" />}
                  </a>
                ))}
                <span className="on-slab pl-1 text-sm text-chrome">Reviews and updates</span>
              </div>
            </div>
          </div>
          <div>
            <QuoteForm />
            <p className="on-slab mt-3 text-center text-sm text-chrome">
              Form not loading?{" "}
              <a href="https://app.coastaflow.ai/widget/form/36fE9EOmL1h2zzX8K2aj" target="_blank" rel="noopener noreferrer" className="font-semibold text-electric underline underline-offset-4">
                Open it in a new tab
              </a>{" "}
              or text {site.phone}.
            </p>
          </div>
        </div>
      </section>

      {/* FAST LANES: prefilled texts for the situations that come with a deadline */}
      <section className="band glass-deep my-10 overflow-hidden">
        <div className="relative z-[2] mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <h2 data-sc-in="" className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            On a deadline? <span className="text-electric">Text the short version.</span>
          </h2>
          <p data-sc-in="" className="mt-3 max-w-2xl text-lg leading-relaxed text-chrome">
            On a phone, each button opens a text to Bob with the right questions already filled in. Fill in the blanks and attach photos.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {lanes.map((l, i) => (
              <a key={l.title} href={sms(l.text)} data-sc-in="" style={d(i * 60)} className="glass lift flex h-full cursor-pointer flex-col rounded-2xl p-6">
                <span className="relative z-[2] flex h-11 w-11 items-center justify-center rounded-xl bg-electric/12 ring-1 ring-electric/35">
                  <l.icon className="h-5 w-5 text-electric" aria-hidden="true" />
                </span>
                <span className="relative z-[2] mt-5 font-display text-xl font-extrabold text-white">{l.title}</span>
                <span className="relative z-[2] mt-2 flex-1 text-[0.95rem] leading-relaxed text-chrome">{l.body}</span>
                <span className="relative z-[2] mt-5 text-sm font-bold text-electric">Start the text</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-14 sm:px-6 lg:grid-cols-2">
        <div data-sc-in="" className="glass-deep rounded-2xl p-7 sm:p-9">
          <div className="relative z-[2]">
            <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">What happens after you reach out</h2>
            <ol className="mt-6 space-y-5">
              {steps.map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-electric/12 font-display text-base font-extrabold text-electric ring-1 ring-electric/35">{i + 1}</span>
                  <span>
                    <span className="block font-display text-lg font-extrabold text-white">{t}</span>
                    <span className="mt-1 block text-[0.95rem] leading-relaxed text-chrome">{b}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div data-sc-in="" style={d(80)} className="glass rounded-2xl p-7">
            <div className="relative z-[2]">
              <h2 className="font-display text-2xl font-extrabold text-white">Send these for the fastest quote</h2>
              <ul className="mt-5 space-y-3">
                {include.map((x) => (
                  <li key={x} className="flex gap-3 text-[0.95rem] leading-relaxed text-chrome">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.95rem] leading-relaxed text-chrome">
                Wondering what drives the number? Read <Link href="/pricing" className="font-semibold text-electric underline underline-offset-4">how our pricing works</Link>, or build a list of what your property needs with the{" "}
                <Link href="/tools/exterior-cleaning-planner" className="font-semibold text-electric underline underline-offset-4">exterior cleaning planner</Link>.
              </p>
            </div>
          </div>
          <div data-sc-in="" style={d(160)} className="glass-blue rounded-2xl p-7">
            <div className="relative z-[2]">
              <Gift className="h-7 w-7 text-electric" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl font-extrabold text-white">Did a neighbor send you?</h2>
              <p className="mt-3 text-base leading-relaxed text-chrome">
                Mention their name when you reach out. When you book, they get a <strong className="text-white">$25 credit</strong>, and after four referrals they can choose a{" "}
                <strong className="text-white">$100 Visa card</strong> instead.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-6">
        <div data-sc-in="" className="glass rounded-2xl p-7">
          <div className="relative z-[2]">
            <h2 className="font-display text-2xl font-extrabold text-white">Where we work</h2>
            <p className="mt-3 text-base leading-relaxed text-chrome">
              Based in Bluffton and serving{" "}
              {locations.map((l, i) => (
                <span key={l.slug}>
                  <Link href={`/service-areas/${l.slug}`} className="font-semibold text-electric hover:underline">{l.shortName}</Link>
                  {i < locations.length - 2 ? ", " : i === locations.length - 2 ? ", and " : ""}
                </span>
              ))}
              , including gated and HOA communities. Outside those towns? Call or text and ask. If we cannot get to you, we will say so.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
