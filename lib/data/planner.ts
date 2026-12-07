/**
 * Rules behind the exterior cleaning planner. Frequencies match the canonical
 * schedule used across the site's copy; change them here and the tool follows.
 */
export type SurfaceId =
  | "siding"
  | "stucco"
  | "shingle-roof"
  | "metal-roof"
  | "driveway"
  | "pavers"
  | "pool-deck"
  | "porch"
  | "fence"
  | "deck"
  | "masonry";

export type ConditionId = "shade" | "water" | "irrigation" | "hoa" | "deadline" | "rental";

export type SurfaceRule = {
  id: SurfaceId;
  label: string;
  method: string;
  methodTone: "soft" | "pressure" | "reduced";
  frequency: string;
  /** used when shade or water is checked */
  frequencyHumid?: string;
  bestMonths: string;
  note: string;
  service: string;
};

export const surfaceRules: SurfaceRule[] = [
  {
    id: "siding",
    label: "Vinyl or fiber cement siding",
    method: "Soft wash",
    methodTone: "soft",
    frequency: "Every 12 to 24 months",
    frequencyHumid: "Every 12 months",
    bestMonths: "February to May, or a fall reset in September and October",
    note: "Low pressure and a cleaning solution that kills algae at the root. High pressure can force water behind the boards.",
    service: "house-washing",
  },
  {
    id: "stucco",
    label: "Stucco, tabby, or painted wood",
    method: "Soft wash",
    methodTone: "soft",
    frequency: "Every 12 to 24 months",
    frequencyHumid: "Every 12 months",
    bestMonths: "February to May, or September and October",
    note: "Soft, porous surfaces. Pressure pits tabby, cracks stucco, and strips paint, so the solution does the work.",
    service: "soft-washing",
  },
  {
    id: "shingle-roof",
    label: "Shingle roof",
    method: "Low-pressure soft wash (never a pressure washer)",
    methodTone: "soft",
    frequency: "Every few years, when streaks return. Check it yearly",
    frequencyHumid: "Check yearly. Shaded and north slopes streak first",
    bestMonths: "October to February, when cooler surfaces let the treatment dwell",
    note: "Black streaks are Gloeocapsa magma, a cyanobacteria commonly called roof algae. Pressure strips shingle granules.",
    service: "roof-cleaning",
  },
  {
    id: "metal-roof",
    label: "Metal roof",
    method: "Soft wash with a same-day rinse",
    methodTone: "soft",
    frequency: "When the green-gray film returns. Check it yearly",
    bestMonths: "October to February",
    note: "Metal cleans up dramatically and can be rinsed the same day, so you see the result before we leave.",
    service: "roof-cleaning",
  },
  {
    id: "driveway",
    label: "Concrete driveway and walkways",
    method: "Pre-treat, then a rotary surface cleaner",
    methodTone: "pressure",
    frequency: "Once a year",
    frequencyHumid: "Twice a year under heavy shade",
    bestMonths: "May and June, ahead of summer",
    note: "Concrete is where pressure belongs. A surface cleaner gives an even finish without wand stripes.",
    service: "driveway-concrete-cleaning",
  },
  {
    id: "pavers",
    label: "Paver patio, drive, or path",
    method: "Surface cleaner at a paver-safe pressure",
    methodTone: "pressure",
    frequency: "Once a year",
    frequencyHumid: "Twice a year under heavy shade",
    bestMonths: "April to June",
    note: "Cleaned without blasting out the joint sand. Re-sanding or sealing is a separate job if you want it.",
    service: "driveway-concrete-cleaning",
  },
  {
    id: "pool-deck",
    label: "Pool deck",
    method: "Pre-treat, then a surface cleaner, rinsed away from the pool",
    methodTone: "pressure",
    frequency: "Once a year, before pool season",
    frequencyHumid: "Twice a year if it stays shaded or slick",
    bestMonths: "April and May",
    note: "Slick pool decks are an algae problem, and a safety problem. Clean before the season starts.",
    service: "driveway-concrete-cleaning",
  },
  {
    id: "porch",
    label: "Screened porch, lanai, or pool cage",
    method: "Low pressure with a mild solution",
    methodTone: "soft",
    frequency: "Once a year, after pollen season",
    frequencyHumid: "Once a year after pollen, plus a fall rinse",
    bestMonths: "Late April, after the pollen drop",
    note: "Screens tear and spline pops out under pressure. Washed gently inside and out, floor included.",
    service: "screened-porch-cleaning",
  },
  {
    id: "fence",
    label: "Wood or vinyl fence",
    method: "Soft-wash pre-treat, then reduced pressure along the grain",
    methodTone: "reduced",
    frequency: "Once a year, or before staining",
    bestMonths: "Spring or fall, on a dry stretch if you plan to stain",
    note: "Full pressure furs and splinters wood. Let it dry a couple of days before any stain.",
    service: "fence-deck-cleaning",
  },
  {
    id: "deck",
    label: "Wood or composite deck",
    method: "Soft-wash pre-treat, then reduced pressure along the grain",
    methodTone: "reduced",
    frequency: "Once a year, or before staining",
    bestMonths: "Spring or fall",
    note: "Clean, dry wood takes stain evenly. Composite still grows mildew in its texture.",
    service: "fence-deck-cleaning",
  },
  {
    id: "masonry",
    label: "Brick or block walls",
    method: "Pre-treat, then controlled pressure",
    methodTone: "pressure",
    frequency: "Once a year",
    bestMonths: "Any dry stretch, spring through fall",
    note: "Brick and block hold dark organic staining that comes off well with pre-treatment.",
    service: "pressure-power-washing",
  },
];

export const conditionOptions: { id: ConditionId; label: string; hint: string }[] = [
  { id: "shade", label: "Heavy shade or tree cover", hint: "Live oaks, pines, or walls that rarely see sun" },
  { id: "water", label: "Near the water or marsh", hint: "Oceanfront, sound, river, lagoon, or marsh-side" },
  { id: "irrigation", label: "Orange stains from sprinklers", hint: "Well or lagoon irrigation with iron in it" },
  { id: "hoa", label: "HOA or gated community", hint: "Appearance standards or a letter on the counter" },
  { id: "deadline", label: "Listing, event, or HOA deadline coming up", hint: "Photos, guests, or a compliance date" },
  { id: "rental", label: "Vacation rental", hint: "Cleaning has to fit around guests" },
];

export const conditionAdvice: Record<ConditionId, { text: string; href: string; link: string }> = {
  shade: { text: "Shade keeps surfaces damp, so plan on the shorter end of every interval, especially north walls and roof slopes.", href: "/blog/why-lowcountry-homes-turn-green", link: "Why Lowcountry homes turn green" },
  water: { text: "Salt and marsh air leave a film that rain will not remove. A fall rinse after the humid season pays off.", href: "/blog/hilton-head-vacation-rental-exterior-cleaning", link: "Salt air and island homes" },
  irrigation: { text: "Orange stains are iron, not algae, and need a different treatment. Adjusting sprinkler heads keeps them from coming back.", href: "/blog/irrigation-rust-stains-lowcountry", link: "Irrigation rust stains explained" },
  hoa: { text: "HOA letters usually cover siding, roofs, and driveways. One visit typically clears all three.", href: "/blog/hoa-letter-exterior-cleaning", link: "What to do about an HOA letter" },
  deadline: { text: "Book one to two weeks before the date so everything is dry, settled, and photo-ready.", href: "/blog/exterior-cleaning-before-listing-your-home", link: "Cleaning before listing photos" },
  rental: { text: "Exterior work rarely affects guests. Share checkout and check-in times so concrete and porches are dry before arrival.", href: "/blog/hilton-head-vacation-rental-exterior-cleaning", link: "The rental exterior checklist" },
};
