"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { ResultImage } from "@/lib/data/results";

/** Curated 6 up front; full catalog expands on demand. */
export default function GalleryGrid({
  featured,
  rest,
}: {
  featured: ResultImage[];
  rest: ResultImage[];
}) {
  const [open, setOpen] = useState(false);

  const Card = ({ g }: { g: ResultImage }) => (
    <figure className="group">
      <Link href={`/services/${g.serviceSlug}`} className="glass lift block cursor-pointer rounded-2xl p-1.5" aria-label={`${g.alt}. See ${g.service}`}>
        <div className="relative z-[2] aspect-[4/3] overflow-hidden rounded-xl bg-ink/40">
          <Image src={`/results/${g.file}`} alt={g.alt} fill sizes="(max-width: 640px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]" />
          <span className="chip absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate">
            {g.service}
          </span>
        </div>
      </Link>
    </figure>
  );

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {featured.map((g) => <Card key={g.file} g={g} />)}
      </div>
      {open && (
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {rest.map((g) => <Card key={g.file} g={g} />)}
        </div>
      )}
      <div className="mt-8 text-center">
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="btn-glass"
        >
          {open ? (
            <><ChevronUp className="h-4 w-4 text-electric" aria-hidden="true" /> Show less</>
          ) : (
            <><ChevronDown className="h-4 w-4 text-electric" aria-hidden="true" /> View full project catalog ({rest.length} more photos)</>
          )}
        </button>
      </div>
    </div>
  );
}
