export type FaqItem = { q: string; a: string; featured?: boolean };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

/**
 * Site-wide questions. Service-specific questions live on each service in
 * services.ts; the /faq page shows both. Answers may use [label](/path).
 * Nothing here may state prices, insurance, licensing, or years in business
 * until the owner supplies them.
 */
export const faqGroups: FaqGroup[] = [
  {
    id: "quotes",
    title: "Quotes and pricing",
    items: [
      {
        q: "How much does pressure washing cost in Bluffton or Hilton Head?",
        a: "It depends on the size of the property, the surfaces, how heavy the growth is, and access. We do not publish a one-size price list because a single-story ranch and a three-story stucco home on Hilton Head are not the same job. You get one firm number before any work starts. See [how our pricing works](/pricing).",
        featured: true,
      },
      {
        q: "Are quotes free?",
        a: "Yes. Call or text 843-321-9345 or send the [quote form](/contact). Photos of each side of the house or the surfaces you want cleaned make the quote faster, but they are not required.",
        featured: true,
      },
      {
        q: "Will the price change once you start?",
        a: "No. The quote is the price. If we find something during the walkaround that changes the scope, like damage that needs a roofer instead of a cleaner, we tell you before any work starts, not after.",
      },
      {
        q: "Is it cheaper to bundle services?",
        a: "Usually. Setup, travel, and water hookups happen once, so a house wash, driveway, and porch in one visit costs less than three separate visits. Ask for a bundled quote.",
      },
      {
        q: "Do you have a referral program?",
        a: "Yes. Refer a neighbor who books and you get a $25 credit. After four referrals, you can choose a $100 Visa card instead. Just have them mention your name when they call or text.",
        featured: true,
      },
    ],
  },
  {
    id: "visits",
    title: "Scheduling and the visit",
    items: [
      {
        q: "Do I need to be home?",
        a: "No. As long as we can reach a working outdoor spigot and get through any gates, we can do the work while you are out. We will text you when we arrive and when we finish.",
        featured: true,
      },
      {
        q: "How should I prepare for the visit?",
        a: "Close windows and doors, move cars off the driveway, bring pets inside, and clear furniture or planters off the areas being cleaned. Point out anything delicate: plants, loose siding, torn screens, or outdoor electronics. Each [service page](/services) has its own prep checklist.",
      },
      {
        q: "What if it rains?",
        a: "Light rain usually does not stop a wash, since everything gets wet anyway. Heavy rain, lightning, or high wind does. If the weather turns, we will reschedule with you rather than rush the job.",
      },
      {
        q: "Do you use my water?",
        a: "Yes, we connect to an outdoor spigot. If your spigots are not working or are hard to reach, tell us when you ask for a quote so we can plan for it.",
      },
      {
        q: "What happens if you miss a spot?",
        a: "Every job ends with a walkthrough, and our 100% satisfaction guarantee means that if something is not right, we come back and make it right. No arguing, no extra charge.",
        featured: true,
      },
    ],
  },
  {
    id: "methods",
    title: "Methods and safety",
    items: [
      {
        q: "What is the difference between soft washing and pressure washing?",
        a: "Soft washing uses low pressure and a cleaning solution that kills algae and mildew at the root. Pressure washing uses high-pressure water to clean hard surfaces. Siding, roofs, screens, and stucco get soft washed; concrete and pavers get pressure. Full breakdown: [soft wash vs. pressure wash](/blog/soft-wash-vs-pressure-wash).",
        featured: true,
      },
      {
        q: "Will the cleaning solution hurt my plants or pets?",
        a: "We soak plants before, during, and after the wash and keep overspray off them. Once surfaces are rinsed and dry, the yard is back to normal for kids and pets. More in [will soft washing hurt my plants](/blog/will-soft-washing-hurt-my-plants).",
      },
      {
        q: "Do you pressure wash roofs?",
        a: "Never on shingles. High pressure strips the protective granules, and the Asphalt Roofing Manufacturers Association advises against it. We clean roofs with a low-pressure soft wash. See [can you pressure wash a roof](/blog/can-you-pressure-wash-a-roof).",
      },
      {
        q: "Why does the green come back so fast here?",
        a: "Lowcountry humidity, shade, and spring pollen are ideal for algae and mildew, and a blast with pressure leaves the roots behind. A soft wash kills the growth, which buys much more time. Read [why Lowcountry homes turn green](/blog/why-lowcountry-homes-turn-green).",
      },
      {
        q: "Can you remove orange rust stains?",
        a: "Often. Orange stains from iron in irrigation water need a different treatment than algae. Point them out when you ask for a quote and we will tell you honestly what can come off. See [irrigation rust stains](/blog/irrigation-rust-stains-lowcountry).",
      },
    ],
  },
  {
    id: "area",
    title: "Service area",
    items: [
      {
        q: "Where do you work?",
        a: "Bluffton, Hilton Head Island, Beaufort, Okatie, Hardeeville, Ridgeland, and the surrounding Lowcountry. Each town has its own page under [service areas](/service-areas).",
        featured: true,
      },
      {
        q: "Do you work in gated communities?",
        a: "Yes, including plantation and HOA communities across Bluffton and Hilton Head. Share gate instructions and any HOA rules on work hours when you book.",
      },
      {
        q: "I am just outside your towns. Will you come?",
        a: "Maybe. Call or text 843-321-9345 with your address. If we can get to you, we will say so, and if we cannot, we will say that too.",
      },
    ],
  },
  {
    id: "partners",
    title: "HOAs, realtors, and rentals",
    items: [
      {
        q: "I got an HOA letter. What should I do?",
        a: "Note the deadline, then call or text us with it. Most exterior appearance violations are a one-visit fix. Step-by-step: [got an HOA letter](/blog/hoa-letter-exterior-cleaning).",
      },
      {
        q: "Can you schedule around a listing photo date?",
        a: "Yes. Tell us the shoot date and we will plan the wash a few days ahead so everything is dry and settled. See [our page for realtors and property managers](/commercial-hoa-property-management).",
      },
      {
        q: "Can you work around vacation rental turnovers?",
        a: "Yes. Give us the checkout and check-in times. Exterior work rarely affects guests, and we plan concrete and porch work so it is dry before arrival.",
      },
    ],
  },
];

export const allGeneralFaqs = faqGroups.flatMap((g) => g.items);
export const featuredFaqs = allGeneralFaqs.filter((f) => f.featured);
