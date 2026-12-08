import type { CSSProperties, ReactNode } from "react";

/**
 * Scroll reveal driven by the scrollcraft engine (data-sc-in: fires once on
 * entry). Put glass classes on the Reveal itself via className rather than on
 * a child, so the fade never sits above a backdrop-filter.
 * Content is fully visible without JS (see globals.css).
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  eager = false,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
}) {
  if (eager) {
    return (
      <div className={className || undefined} style={style}>
        {children}
      </div>
    );
  }
  const merged = delay
    ? ({ ...style, "--sc-d": `${Math.round(delay * 1000)}ms` } as CSSProperties)
    : style;
  return (
    <div data-sc-in="" className={className || undefined} style={merged}>
      {children}
    </div>
  );
}
