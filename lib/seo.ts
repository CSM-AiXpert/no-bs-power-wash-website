import type { Metadata } from "next";
import { site } from "@/lib/data/site";

/** Date the site-wide copy was last revised. Feeds sitemap lastmod for static pages. */
export const SITE_UPDATED = "2026-12-07";

export const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`);

type PageMetaInput = {
  /** bare page title: the layout template appends the brand */
  title: string;
  description: string;
  path: string;
  /** 1200x630 social card under /public */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** set when the title must not get the brand suffix */
  absoluteTitle?: boolean;
};

/**
 * Every page builds its metadata here so canonical, Open Graph and Twitter
 * tags always agree. Next does not deep-merge `openGraph` from the layout, so
 * a page that skips this would inherit the home page card.
 */
export function pageMeta({
  title,
  description,
  path,
  image = "/social-share.webp",
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  absoluteTitle,
}: PageMetaInput): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | No BS Power Wash`;
  const alt = imageAlt ?? socialTitle;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      siteName: site.name,
      title: socialTitle,
      description,
      url: abs(path),
      type,
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt }],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{ url: image, alt }],
    },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a) },
    })),
  };
}

/** `[label](/path)` -> `label`, for schema and meta text */
export function stripLinks(text: string) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
}

export const BUSINESS_ID = `${site.url}/#business`;
