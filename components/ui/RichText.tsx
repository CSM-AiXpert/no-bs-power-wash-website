import Link from "next/link";
import { Fragment } from "react";

/**
 * Renders copy that may contain `[label](/path)` links and `**bold**` runs.
 * Internal paths become next/link; anything else opens normally.
 */
export default function RichText({ text, linkClassName = "font-semibold text-electric underline underline-offset-4 hover:text-white" }: { text: string; linkClassName?: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          if (href.startsWith("/")) {
            return (
              <Link key={i} href={href} className={linkClassName}>
                {label}
              </Link>
            );
          }
          return (
            <a key={i} href={href} className={linkClassName} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {label}
            </a>
          );
        }
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
