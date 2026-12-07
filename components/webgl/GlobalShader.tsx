"use client";

import { usePathname } from "next/navigation";
import PowerWashBackground from "@/components/webgl/PowerWashBackground";

/**
 * Global fixed kinetic background.
 * tide (electric-blue work light) on home + services + results + contact.
 * undertow (signal-red work light and red-tinted streams) on about, blog,
 * service-areas, legal.
 * One WebGL context for the whole visit; the palette crossfades between routes.
 */
const TIDE = /^\/$|^\/services|^\/results|^\/contact/;

export default function GlobalShader() {
  const pathname = usePathname() || "/";
  const variant = TIDE.test(pathname) ? "tide" : "undertow";
  return <PowerWashBackground variant={variant} />;
}
