import Link from "next/link";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";

/** Visible trail plus BreadcrumbList JSON-LD. The last crumb is the current page. */
export default function Breadcrumbs({ crumbs, className = "" }: { crumbs: Crumb[]; className?: string }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(crumbs)) }} />
      <nav aria-label="Breadcrumb" className={`eyebrow on-slab ${className}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li>
            <Link href="/" className="hover:text-white">Home</Link>
          </li>
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {i === crumbs.length - 1 ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <Link href={c.path} className="hover:text-white">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
