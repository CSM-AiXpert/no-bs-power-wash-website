import Image from "next/image";
import DroneClip, { type DroneName } from "@/components/ui/DroneClip";

/** Services with matching drone footage. Roof and fence have none yet, so they keep their photo. */
const SERVICE_CLIPS: Record<string, DroneName> = {
  "house-washing": "softwash-arc",
  "soft-washing": "gable-sky",
  "driveway-concrete-cleaning": "driveway-wand",
  "pressure-power-washing": "clean-line",
  "screened-porch-cleaning": "porch-steps",
};

/**
 * Fills a positioned box: real job footage for the service when it exists,
 * otherwise the result photo.
 */
export default function ServiceMedia({ slug, src, alt, sizes }: { slug: string; src: string; alt: string; sizes: string }) {
  const clip = SERVICE_CLIPS[slug];
  if (clip) return <DroneClip name={clip} className="absolute inset-0 h-full w-full object-cover" />;
  return <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />;
}
