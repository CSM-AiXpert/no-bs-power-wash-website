"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ClipboardCopy, MessageSquare } from "lucide-react";
import { surfaceRules, conditionOptions, conditionAdvice, type SurfaceId, type ConditionId } from "@/lib/data/planner";
import { site } from "@/lib/data/site";

const towns = ["Bluffton", "Hilton Head Island", "Beaufort", "Okatie", "Hardeeville", "Ridgeland", "Somewhere else nearby"];

const toneCls: Record<string, string> = {
  soft: "bg-electric/15 text-electric ring-electric/40",
  pressure: "bg-signal/15 text-signal-ink ring-signal/40",
  reduced: "bg-white/10 text-white ring-white/30",
};
const toneLabel: Record<string, string> = { soft: "Soft wash", pressure: "Pressure", reduced: "Reduced pressure" };

export default function CleaningPlanner() {
  const [surfaces, setSurfaces] = useState<SurfaceId[]>(["siding", "driveway"]);
  const [conditions, setConditions] = useState<ConditionId[]>([]);
  const [town, setTown] = useState("Bluffton");
  const [copied, setCopied] = useState(false);

  const toggle = <T extends string>(list: T[], set: (v: T[]) => void, id: T) =>
    set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const humid = conditions.includes("shade") || conditions.includes("water");
  const plan = useMemo(
    () =>
      surfaceRules
        .filter((r) => surfaces.includes(r.id))
        .map((r) => ({ ...r, freq: humid && r.frequencyHumid ? r.frequencyHumid : r.frequency })),
    [surfaces, humid],
  );

  const summary = useMemo(() => {
    const lines = [
      `Hi Bob, here is my exterior cleaning plan from nobspowerwash.com (${town}):`,
      ...plan.map((p) => `- ${p.label}: ${p.method}. ${p.freq}.`),
    ];
    const extras = conditionOptions.filter((c) => conditions.includes(c.id)).map((c) => c.label.toLowerCase());
    if (extras.length) lines.push(`Notes: ${extras.join(", ")}.`);
    lines.push("Can you give me a quote?");
    return lines.join("\n");
  }, [plan, conditions, town]);

  const smsHref = `sms:+18433219345?&body=${encodeURIComponent(summary)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      {/* INPUTS */}
      <form className="glass-deep rounded-2xl p-6 sm:p-8" onSubmit={(e) => e.preventDefault()} aria-describedby="planner-help">
        <div className="relative z-[2] space-y-8">
          <p id="planner-help" className="text-[0.95rem] leading-relaxed text-chrome">
            Pick everything you want cleaned, then tell us about your lot. Your plan updates as you go.
          </p>

          <fieldset>
            <legend className="font-display text-lg font-extrabold text-white">1. What needs cleaning?</legend>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {surfaceRules.map((r) => {
                const on = surfaces.includes(r.id);
                return (
                  <label
                    key={r.id}
                    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-[0.92rem] font-semibold transition-colors duration-150 ${on ? "border-electric/70 bg-electric/12 text-white" : "border-white/12 bg-white/[0.03] text-chrome hover:border-white/30"}`}
                  >
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(surfaces, setSurfaces, r.id)} />
                    <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${on ? "border-electric bg-electric text-ink" : "border-white/35"}`}>
                      {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    </span>
                    {r.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-lg font-extrabold text-white">2. Anything true about your property?</legend>
            <div className="mt-4 grid gap-2.5">
              {conditionOptions.map((c) => {
                const on = conditions.includes(c.id);
                return (
                  <label
                    key={c.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 px-3.5 py-3 transition-colors duration-150 ${on ? "border-signal/60 bg-signal/10" : "border-white/12 bg-white/[0.03] hover:border-white/30"}`}
                  >
                    <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(conditions, setConditions, c.id)} />
                    <span aria-hidden="true" className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${on ? "border-signal bg-signal text-white" : "border-white/35"}`}>
                      {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    </span>
                    <span>
                      <span className="block text-[0.95rem] font-semibold text-white">{c.label}</span>
                      <span className="block text-sm text-mist">{c.hint}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="planner-town" className="font-display text-lg font-extrabold text-white">3. Where is it?</label>
            <select
              id="planner-town"
              value={town}
              onChange={(e) => setTown(e.target.value)}
              className="mt-3 block min-h-12 w-full rounded-xl border-2 border-white/15 bg-ink/70 px-3.5 text-base text-white focus:border-electric focus:outline-none"
            >
              {towns.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </form>

      {/* OUTPUT */}
      <section aria-live="polite" aria-labelledby="plan-title" className="glass-blue rounded-2xl p-6 sm:p-8">
        <div className="relative z-[2]">
          <h2 id="plan-title" className="font-display text-2xl font-extrabold text-white">Your cleaning plan</h2>
          {plan.length === 0 ? (
            <p className="mt-4 text-chrome">Pick at least one surface to see the right method and schedule for it.</p>
          ) : (
            <ol className="mt-5 space-y-4">
              {plan.map((p) => (
                <li key={p.id} className="rounded-xl border border-white/12 bg-ink/40 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-extrabold text-white">{p.label}</h3>
                    <span className={`rounded-full px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] ring-1 ${toneCls[p.methodTone]}`}>{toneLabel[p.methodTone]}</span>
                  </div>
                  <dl className="mt-3 grid gap-x-4 gap-y-1.5 text-[0.92rem] sm:grid-cols-[7.5rem_1fr]">
                    <dt className="font-semibold text-mist">Method</dt>
                    <dd className="text-chrome">{p.method}</dd>
                    <dt className="font-semibold text-mist">How often</dt>
                    <dd className="text-chrome">{p.freq}</dd>
                    <dt className="font-semibold text-mist">Best time</dt>
                    <dd className="text-chrome">{p.bestMonths}</dd>
                  </dl>
                  <p className="mt-2.5 text-sm leading-relaxed text-mist">{p.note}</p>
                  <Link href={`/services/${p.service}`} className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-electric hover:underline">
                    About this service <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          )}

          {conditions.length > 0 && (
            <div className="mt-6 space-y-3">
              <h3 className="font-display text-lg font-extrabold text-white">Because of your property</h3>
              {conditions.map((c) => (
                <p key={c} className="text-[0.92rem] leading-relaxed text-chrome">
                  {conditionAdvice[c].text}{" "}
                  <Link href={conditionAdvice[c].href} className="font-semibold text-electric underline underline-offset-4">{conditionAdvice[c].link}</Link>
                </p>
              ))}
            </div>
          )}

          {plan.length > 0 && (
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={smsHref} className="btn-primary">
                <MessageSquare className="h-4 w-4" aria-hidden="true" /> Text this plan to Bob
              </a>
              <button type="button" onClick={copy} className="btn-glass">
                <ClipboardCopy className="h-4 w-4" aria-hidden="true" /> {copied ? "Copied" : "Copy plan"}
              </button>
              <Link href="/contact" className="btn-glass">Get a free quote</Link>
            </div>
          )}
          <p className="mt-5 text-xs leading-relaxed text-mist">
            General guidance for Lowcountry homes. Your actual schedule depends on your property. On a desktop, the text button needs a phone; use Copy plan, or call or text {site.phone}.
          </p>
        </div>
      </section>
    </div>
  );
}
