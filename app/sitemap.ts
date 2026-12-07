import type { MetadataRoute } from "next";
import { site } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { posts } from "@/lib/data/blog";
import { locations } from "@/lib/data/locations";
import { pairs, gallery } from "@/lib/data/results";
import { SITE_UPDATED } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const lastModified = SITE_UPDATED;
  const resultImages = [
    ...pairs.flatMap((p) => [`${base}/results/${p.before}`, `${base}/results/${p.after}`]),
    ...gallery.map((g) => `${base}/results/${g.file}`),
  ];
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly", images?: string[]) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
    ...(images ? { images } : {}),
  });

  return [
    page("", 1, "monthly", [`${base}/brand/nobs-logo.webp`, `${base}/social-share.webp`]),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.85, "monthly", s.images.map((i) => `${base}/results/${i}`))),
    page("/service-areas", 0.8),
    ...locations.map((l) => page(`/service-areas/${l.slug}`, 0.8, "monthly", [`${base}/results/${l.image}`])),
    page("/pricing", 0.8),
    page("/commercial-hoa-property-management", 0.75),
    page("/tools/exterior-cleaning-planner", 0.7, "monthly", [`${base}/insights/lowcountry-cleaning-calendar.webp`]),
    page("/faq", 0.7),
    page("/results", 0.7, "monthly", resultImages),
    page("/about", 0.6, "yearly"),
    page("/blog", 0.7, "weekly"),
    ...posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.updated ?? p.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: [
        `${base}/results/${p.image}`,
        ...p.body.flatMap((b) => (b.type === "figure" ? [`${base}${b.src}`] : [])),
      ],
    })),
    page("/contact", 0.9, "yearly"),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
