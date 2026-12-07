export type Location = {
  slug: string;
  name: string;
  shortName: string;
  /** plain city name for schema */
  cityName: string;
  county: string;
  /** <= 45 chars: layout appends the brand */
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  overview: string[];
  localIssues: { title: string; body: string }[];
  seasonal: string;
  communities: string[];
  topServices: string[];
  faqs: { q: string; a: string }[];
  /** town-specific note per top service */
  serviceNotes: Record<string, string>;
  /** real job photo used on the page and card (never captioned as taken in this town) */
  image: string;
  imageAlt: string;
};

export const locations: Location[] = [
  {
    slug: "bluffton-sc",
    name: "Pressure Washing in Bluffton, SC",
    shortName: "Bluffton",
    cityName: "Bluffton",
    county: "Beaufort County",
    metaTitle: "Pressure Washing & Soft Washing in Bluffton SC",
    metaDescription:
      "Bluffton's owner-operated pressure washing and soft washing company. House washing, roof cleaning, driveways, and porches. Free quote: 843-321-9345.",
    headline: "Bluffton's straight-answer exterior cleaning company.",
    intro:
      "Bluffton is home turf for No BS Power Wash. Between the May River humidity, the shade from mature oaks, and fast-growing communities along 278 and Buckwalter, Bluffton homes collect algae, mildew, and roof streaks faster than almost anywhere in the Lowcountry. We wash houses, roofs, driveways, and screened porches all over Bluffton, and much of that work is inside the gated and HOA communities.",
    overview: [
      "Bluffton has two very different kinds of homes, and both get dirty for the same reason. In and around Old Town, older houses sit under big live oaks and Spanish moss, close to the May River, where shade and river air keep siding damp most of the year. Out along Buckwalter Parkway, Bluffton Parkway, and the 278 corridor, newer subdivisions and plantation communities have younger siding and lots of concrete, but the same humidity and the same spring pollen.",
      "Most Bluffton calls we get fall into a few buckets: a green north wall that showed up after a wet summer, black streaks on the roof, a driveway or pool deck gone dark and slick, a screened porch coated in pollen, or an HOA letter with a deadline. Each one gets the method its surface needs. Siding, roofs, and screens get a [soft wash](/services/soft-washing). Concrete and pavers get a [surface-cleaner pressure wash](/services/driveway-concrete-cleaning).",
      "Because Bluffton is where we are based, it is usually the easiest place for us to schedule, and we can often bundle a house wash, driveway, and porch into one visit. If you are in Sun City, Hampton Hall, Hampton Lake, Belfair, or any of the other gated communities, give us the gate details and your HOA's requirements and we will work within them.",
    ],
    localIssues: [
      { title: "May River humidity", body: "Constant moisture off the river keeps siding and concrete damp, which is exactly what algae and mildew need. North and east walls in Bluffton neighborhoods are usually the first to turn green." },
      { title: "Oak shade and pollen", body: "Bluffton's tree cover is beautiful and brutal. Shade slows drying, spring pollen coats everything, and screened porches trap the film on every surface." },
      { title: "HOA appearance standards", body: "Sun City, Hampton Lake, and the other plantation communities send exterior-appearance letters. A soft wash usually resolves the notice in a single visit." },
      { title: "Irrigation stains", body: "Many Bluffton yards are watered from wells or lagoons with high iron content, which leaves orange streaks on lower siding, walks, and driveways. Those need a different treatment than algae, and we will tell you what is realistic." },
    ],
    seasonal:
      "In Bluffton the pine and oak pollen usually peaks in March and April, so a house wash in late winter or right after the pollen drop gets the most mileage. Shaded concrete and pool decks are best cleaned at the start of summer, and fall is the ideal window for roof treatments before the cooler, damp months.",
    communities: ["Sun City Hilton Head", "Palmetto Bluff", "Colleton River", "Belfair", "Berkeley Hall", "Hampton Hall", "Hampton Lake"],
    topServices: ["house-washing", "roof-cleaning", "driveway-concrete-cleaning", "screened-porch-cleaning", "fence-deck-cleaning"],
    faqs: [
      {
        q: "Do you work inside gated communities in Bluffton?",
        a: "Yes. Much of our Bluffton work is in gated and HOA communities. Share the gate instructions when you book and we will arrange access, and if your HOA has rules about work hours or equipment, we follow them.",
      },
      {
        q: "How often should a Bluffton house be washed?",
        a: "Most Bluffton homes do well with a soft wash every 12 to 24 months. Homes under heavy oak cover, near the May River, or with north-facing walls that never see sun usually need it closer to every year.",
      },
      {
        q: "Can you fix the orange stains from my irrigation?",
        a: "Often, yes. Orange irrigation stains come from iron in well or lagoon water, and they need a rust-specific treatment rather than a standard wash. Mention them when you request a quote. Read more in [why your house has orange stains](/blog/irrigation-rust-stains-lowcountry).",
      },
      {
        q: "I got an HOA letter. How fast can you come out?",
        a: "Call or text 843-321-9345 with the deadline on the letter. We will tell you honestly when we can schedule it, and because Bluffton is our home base, it is usually the easiest area for us to fit in. See [what to do about an HOA letter](/blog/hoa-letter-exterior-cleaning).",
      },
    ],
    serviceNotes: {
      "house-washing": "Bluffton's oak-shaded lots and May River humidity turn north walls green fast. A soft wash every 12 to 24 months keeps most Bluffton homes ahead of it, and yearly under heavy tree cover.",
      "roof-cleaning": "Black streaks spread from roof to roof in Bluffton neighborhoods with mature trees. We treat shingles at low pressure, never with a pressure washer, so the granules stay put.",
      "driveway-concrete-cleaning": "Shaded driveways, pool decks, and paver walks in Bluffton go dark and slick quickly. A surface cleaner gives an even finish without the stripes a wand leaves.",
      "screened-porch-cleaning": "Bluffton porches catch the full spring pollen drop. Late April, after the worst of it, is the best time to wash screens, frames, and floors.",
      "fence-deck-cleaning": "Privacy fences and decks along Bluffton's wooded lot lines grow algae on the shady side. Reduced pressure along the grain cleans them without furring the wood.",
    },
    image: "clean-bright-vinyl-siding-after-a-house-wash.webp",
    imageAlt: "Beige vinyl siding on a single-story Lowcountry home, clean after a soft wash",
  },
  {
    slug: "hilton-head-island-sc",
    name: "Pressure Washing on Hilton Head Island, SC",
    shortName: "Hilton Head Island",
    cityName: "Hilton Head Island",
    county: "Beaufort County",
    metaTitle: "Pressure Washing on Hilton Head Island SC",
    metaDescription:
      "Soft washing, roof cleaning, and pressure washing on Hilton Head Island. Salt film, algae, and rental turnovers handled right. Call or text 843-321-9345.",
    headline: "Island homes fight salt air and algae. We fight back.",
    intro:
      "Hilton Head Island properties deal with everything mainland homes face plus salt air off the Atlantic. Salt film, algae, and mildew build fast on siding, roofs, pool decks, and lanais. We work across the island's plantations and gated communities, for homeowners, realtors prepping listings, and property managers handling turnover cleans between guests.",
    overview: [
      "Hilton Head is a barrier island, which means every home on it lives in a salt mist. Ocean air leaves a fine residue on siding, windows, railings, and screens, and that residue holds pollen and mildew against the surface. On the sound side and along Broad Creek, marsh humidity adds to it. The result is a house that looks dull and filmy long before it looks green.",
      "Island homes also tend to have more of the delicate surfaces that need a soft wash: stucco, painted wood trim, cedar shake, and big screened lanais and pool cages. We [soft wash](/services/soft-washing) those surfaces and save pressure for the [driveways, pavers, and pool decks](/services/driveway-concrete-cleaning) that can take it.",
      "A lot of Hilton Head work is on a calendar that is not the owner's. Vacation rentals need to look right between guests, and listings need to look right before the photographer. Tell us the check-in date or the shoot date and we will plan around it. Our [HOA and property management page](/commercial-hoa-property-management) covers how we work with managers and agents.",
    ],
    localIssues: [
      { title: "Salt air film", body: "Ocean air leaves a residue that bonds with pollen and mildew. It dulls paint, glass, and railings, and it does not rinse off with a garden hose." },
      { title: "Rental turnover pressure", body: "Vacation properties need to photograph and show perfectly on a schedule. We fit listing shoots and guest turnovers without drama." },
      { title: "Strict plantation standards", body: "Sea Pines, Palmetto Dunes, and the other plantations expect clean exteriors. We know what usually passes inspection and what gets a letter." },
      { title: "Lanais and pool cages", body: "Island homes lean on screened enclosures and pool decks, and they collect salt, pollen, and algae faster than any other part of the house. They need low pressure on the screens and real cleaning on the deck." },
    ],
    seasonal:
      "On Hilton Head the busiest stretch is spring, ahead of the summer rental season, followed by a fall reset after hurricane season and a summer of salt and humidity. Oceanfront and sound-side homes often benefit from a lighter rinse between full washes because the salt never really stops.",
    communities: ["Sea Pines", "Palmetto Dunes", "Hilton Head Plantation", "Indigo Run", "Long Cove Club", "Wexford", "Port Royal Plantation"],
    topServices: ["house-washing", "soft-washing", "roof-cleaning", "driveway-concrete-cleaning", "screened-porch-cleaning"],
    faqs: [
      {
        q: "Can you clean a vacation rental between guests?",
        a: "Yes, as long as we know the checkout and check-in times. Exterior washes happen outside, so they rarely affect guests, but we plan concrete and porch work so everything is dry before arrival.",
      },
      {
        q: "Why does my Hilton Head house look dull even after it rains?",
        a: "Rain does not remove salt film. Salt residue from ocean air bonds with pollen and mildew and stays on siding, glass, and railings. A soft wash breaks it down so the surface rinses clean.",
      },
      {
        q: "Do you work in Sea Pines and the other plantations?",
        a: "Yes. We work in the gated plantations across the island. Share your gate pass details when you book and let us know if your community has rules on work hours or equipment.",
      },
      {
        q: "Can you get a home ready for listing photos?",
        a: "Yes. Tell us the shoot date and we will schedule the wash a few days before so everything is dry and settled. Read [why exterior cleaning comes before the photographer](/blog/exterior-cleaning-before-listing-your-home).",
      },
    ],
    serviceNotes: {
      "house-washing": "Island homes carry salt film on top of the usual algae and pollen. A soft wash breaks the film down so siding, trim, and glass rinse clean instead of staying dull.",
      "soft-washing": "Stucco, cedar, painted trim, and big screened lanais are common on Hilton Head, and none of them should see high pressure. Soft washing protects the finish.",
      "roof-cleaning": "Shaded island roofs under live oaks and pines streak quickly. Low-pressure treatment kills the algae and keeps shingles intact for the next listing or inspection.",
      "driveway-concrete-cleaning": "Paver drives, pool decks, and boardwalk-style paths take a beating from salt, sand, and shade. We clean them evenly and keep the joint sand in place.",
      "screened-porch-cleaning": "Lanais and pool cages collect salt, pollen, and algae faster than any other part of an island home. Low pressure on the screens, real cleaning on the deck.",
    },
    image: "circular-driveway-at-a-stucco-home-after-cleaning.webp",
    imageAlt: "Large stucco home with a clean circular paver driveway after an exterior cleaning",
  },
  {
    slug: "beaufort-sc",
    name: "Pressure Washing in Beaufort, SC",
    shortName: "Beaufort",
    cityName: "Beaufort",
    county: "Beaufort County",
    metaTitle: "Pressure Washing & Soft Washing in Beaufort SC",
    metaDescription:
      "Gentle soft washing for Beaufort's historic and waterfront homes, plus porch, driveway, and roof cleaning. Owner-operated. Free quote: 843-321-9345.",
    headline: "Historic town. Historic humidity. Modern clean.",
    intro:
      "Beaufort's charm comes with age: older siding, older stucco, older paint. Those surfaces need a gentler hand, which is exactly what soft washing is for. From the historic district to the sea islands and gated communities like Dataw Island, we clean Beaufort homes, porches, and driveways without risking the surfaces that make them special.",
    overview: [
      "Beaufort is surrounded by water: the Beaufort River, the marsh, and the sea islands beyond. That water keeps the air heavy, and shaded homes along the bluff and out on Lady's Island grow algae and mildew year-round. Add the Spanish moss and live oaks that make the town what it is, and you have surfaces that rarely get a chance to dry.",
      "Many Beaufort homes are old, and old surfaces are fragile. Historic wood siding, original mortar, tabby, and layers of old paint can be ruined by a pressure washer in seconds. Our approach is a [soft wash](/services/soft-washing): a cleaning solution does the work, and the rinse is gentle. The same goes for the deep porches Beaufort is known for, which we clean with care for the railings, ceilings, and floors.",
      "Newer communities like Habersham, Coosaw Point, Dataw Island, and Cat Island have newer materials but the same marsh moisture, plus HOA standards. Whether your home is a century old or a few years old, the method is matched to the surface, and the price is straight.",
    ],
    localIssues: [
      { title: "Older, delicate surfaces", body: "High pressure on aged wood, stucco, or old mortar is a repair bill waiting to happen. Soft washing cleans Beaufort's older homes safely." },
      { title: "Marsh and river moisture", body: "Beaufort is surrounded by water. Shaded marsh-side homes stay damp and grow algae year-round." },
      { title: "Porch culture", body: "Beaufort loves a porch, and porches collect pollen, cobwebs, and mildew. Our porch cleaning keeps them usable all season." },
      { title: "Tabby and historic masonry", body: "Tabby and old lime mortar are soft and porous. They need low pressure and the right solution, never a blast that pits the surface." },
    ],
    seasonal:
      "Beaufort's porch season runs most of the year, so many homeowners book a full wash in early spring after the pollen and a porch and siding rinse in the fall. Marsh-front homes may need attention on the shaded side more often than the rest of the house.",
    communities: ["Dataw Island", "Cat Island", "Coosaw Point", "Habersham"],
    topServices: ["soft-washing", "house-washing", "screened-porch-cleaning", "roof-cleaning"],
    faqs: [
      {
        q: "Is soft washing safe for a historic home?",
        a: "It is the safest professional option. Soft washing uses low pressure and a cleaning solution instead of force, so old wood, paint, mortar, and tabby are not blasted. We still check the surface first and flag anything loose or failing before we start.",
      },
      {
        q: "Do you clean deep wraparound porches?",
        a: "Yes. Porch floors, railings, ceilings, and columns all get the right treatment for their material. Read [screened porch cleaning in the Lowcountry](/blog/screened-porch-pollen-mildew-cleaning) for how we approach them.",
      },
      {
        q: "Do you serve Lady's Island and the sea islands?",
        a: "Yes, along with Dataw Island, Cat Island, and the rest of the Beaufort area. If you are not sure you are in range, call or text and ask. We will tell you straight.",
      },
      {
        q: "How often should a marsh-front home be washed?",
        a: "Usually once a year, with the shaded and marsh-facing sides checked more often. Homes with constant shade and water exposure grow back faster than inland homes.",
      },
    ],
    serviceNotes: {
      "soft-washing": "Beaufort's older wood, original mortar, and tabby are fragile. Soft washing lets the cleaning solution do the work so historic surfaces are not blasted.",
      "house-washing": "Marsh-side and bluff homes in Beaufort stay damp on the shaded side. A yearly soft wash keeps algae from setting into siding and trim.",
      "screened-porch-cleaning": "Beaufort's deep porches are lived in most of the year. We clean floors, railings, ceilings, and screens with care for older finishes.",
      "roof-cleaning": "Roofs under Beaufort's live oaks and Spanish moss streak and grow moss on shaded slopes. Low-pressure treatment handles both without damaging the shingles.",
    },
    image: "white-porch-railing-freshly-cleaned-after-washing.webp",
    imageAlt: "White porch railing and porch floor freshly cleaned after a low-pressure wash",
  },
  {
    slug: "okatie-sc",
    name: "Pressure Washing in Okatie, SC",
    shortName: "Okatie",
    cityName: "Okatie",
    county: "Beaufort County",
    metaTitle: "Pressure Washing & Soft Washing in Okatie SC",
    metaDescription:
      "Soft washing, roof cleaning, and house washing for Okatie riverfront and club community homes, from Spring Island to Callawassie. Call 843-321-9345.",
    headline: "Okatie's riverfront communities, kept spotless.",
    intro:
      "Okatie sits between the Okatie River and some of the Lowcountry's most exclusive gated communities. Spring Island, Oldfield, and Callawassie Island homes are big investments with high appearance standards, and the river environment means constant organic growth on siding, roofs, docks, and driveways. We keep Okatie properties looking the way their owners expect.",
    overview: [
      "Okatie stretches along Okatie Highway (SC 170) between Bluffton and Beaufort, with the Okatie and Colleton Rivers on either side. It is a quieter, more rural part of the Lowcountry, with large lots, deep shade, and a lot of water. That combination is ideal for algae, and it shows up first on roofs and the shaded sides of homes.",
      "Homes in Okatie's club and river communities are often built with premium materials: stucco, tabby, natural wood, and large roofs. Those surfaces are exactly the ones that should never see high pressure. We [soft wash](/services/soft-washing) them so the finish is protected, and use [low-pressure roof cleaning](/services/roof-cleaning) for the streaks that tree-shaded roofs develop.",
      "Because Okatie sits right between Bluffton and Beaufort, it is an easy part of our route. Large properties often bundle a house wash, roof treatment, and concrete cleaning into one visit, which is the most efficient way to bring the whole property back at once.",
    ],
    localIssues: [
      { title: "Riverfront growth", body: "Life on the Okatie and Colleton Rivers means shade, moisture, and algae in every direction. Roof streaks and green siding show up fast here." },
      { title: "High-end finishes", body: "Okatie homes often feature premium stucco, tabby, and custom wood. These surfaces need chemistry and low pressure, not brute force." },
      { title: "Club community standards", body: "Golf and club communities hold members to appearance standards. We handle the exterior side of that requirement." },
      { title: "Large lots, long drives", body: "Bigger properties mean long driveways, walkways, and outbuildings. We plan the visit so everything that needs cleaning gets done together." },
    ],
    seasonal:
      "Okatie's heavy tree cover means pollen and shade drive the schedule. A spring wash after the pollen drop and a fall roof treatment is a common rhythm for the larger wooded lots.",
    communities: ["Spring Island", "Oldfield", "Callawassie Island"],
    topServices: ["soft-washing", "roof-cleaning", "house-washing", "driveway-concrete-cleaning"],
    faqs: [
      {
        q: "Do you clean tabby and stucco homes in Okatie?",
        a: "Yes. Both are soft, porous surfaces that should be soft washed, not pressure washed. We use low pressure and a solution matched to the material.",
      },
      {
        q: "Why do the roofs in my neighborhood all have black streaks?",
        a: "Okatie's shade and river humidity are ideal for the roof algae Gloeocapsa magma, and the spores spread from roof to roof. A low-pressure soft-wash treatment kills it at the root. Read [those black streaks on your roof aren't dirt](/blog/black-streaks-on-roof).",
      },
      {
        q: "Can you clean a large property in one visit?",
        a: "Usually, yes. We plan the visit around everything that needs cleaning so the house, roof, and concrete come back together. Very large properties may take more than one day, and we will tell you up front.",
      },
      {
        q: "Do you work in Spring Island, Oldfield, and Callawassie?",
        a: "Yes. Let us know your community's access requirements and any rules about work hours when you book.",
      },
    ],
    serviceNotes: {
      "soft-washing": "Okatie homes lean on premium stucco, tabby, and natural wood. Soft washing protects those finishes while removing the algae that river humidity brings.",
      "roof-cleaning": "Large, tree-shaded roofs along the Okatie and Colleton Rivers streak early. A soft-wash roof treatment kills the colony at the root.",
      "house-washing": "Wooded river lots keep walls damp. A soft wash every year or so keeps the shaded sides from going green.",
      "driveway-concrete-cleaning": "Long drives and walks on large Okatie lots are cleaned with a surface cleaner for an even finish, often in the same visit as the house.",
    },
    image: "white-metal-roof-being-soft-washed.webp",
    imageAlt: "White metal roof being soft washed at low pressure",
  },
  {
    slug: "hardeeville-sc",
    name: "Pressure Washing in Hardeeville, SC",
    shortName: "Hardeeville",
    cityName: "Hardeeville",
    county: "Jasper County",
    metaTitle: "Pressure Washing & House Washing in Hardeeville SC",
    metaDescription:
      "House washing, driveway cleaning, and soft washing for Hardeeville's new communities, including Latitude Margaritaville and Riverton Pointe. 843-321-9345.",
    headline: "Hardeeville's fastest-growing communities, cleaned right.",
    intro:
      "Hardeeville is booming. Latitude Margaritaville and Riverton Pointe have brought thousands of new homes to the area, and new construction does not stay new-looking for long in Lowcountry humidity. Builders' dust, construction dirt, and first-year algae all show up fast. We help Hardeeville homeowners keep that new-home look without risking new-home surfaces.",
    overview: [
      "Hardeeville, in Jasper County along I-95 and US 17, has become one of the fastest-growing parts of the Lowcountry. Most homes here are new or nearly new, and that changes what they need. The siding is fresh and the concrete is bright, but construction dust, mud splash, and first-season algae arrive quickly, especially on lots that border wetlands or wooded buffers.",
      "New homes are also where a bad first cleaning does the most damage. High pressure can force water behind brand-new siding, etch a young driveway, or strip a fresh coat of paint. We [soft wash](/services/soft-washing) the house and use a [surface cleaner on the concrete](/services/driveway-concrete-cleaning) so the first clean sets a baseline instead of creating a repair.",
      "For homeowners in active-adult communities who would rather not climb ladders or haul a rental machine around, we handle the whole exterior in one visit. Read [what new construction homeowners should know about the first exterior cleaning](/blog/new-construction-first-exterior-cleaning).",
    ],
    localIssues: [
      { title: "New construction residue", body: "Fresh builds carry concrete dust, mud splash, and construction grime on driveways, walks, and lower siding. A proper first clean sets the baseline." },
      { title: "Active-adult community standards", body: "Margaritaville and Riverton Pointe keep their streetscapes sharp. We work within community rules and schedules." },
      { title: "First-year algae", body: "New siding still grows algae in year one here. Catching it early with a soft wash keeps it from setting in." },
      { title: "Wetland and buffer lots", body: "Homes backing onto ponds, wetlands, or wooded buffers stay damper on that side, and the rear walls and patios turn green first." },
    ],
    seasonal:
      "For new Hardeeville homes, the first wash usually makes sense after the first full pollen season and humid summer, when construction residue and early algae have both shown up. After that, a yearly wash keeps it from setting in.",
    communities: ["Latitude Margaritaville", "Riverton Pointe"],
    topServices: ["house-washing", "driveway-concrete-cleaning", "soft-washing", "screened-porch-cleaning"],
    faqs: [
      {
        q: "My home is brand new. Does it really need washing?",
        a: "Often within the first year or two, yes. Construction dust, mud splash, and early algae show up quickly in Lowcountry humidity. A gentle first wash removes them without risking new siding or concrete.",
      },
      {
        q: "Will washing void my builder warranty?",
        a: "A low-pressure soft wash is the gentle option most siding makers prefer, but warranty terms vary. Check your builder and siding documents, and tell us about any specific requirements before we start.",
      },
      {
        q: "Do you work in Latitude Margaritaville and Riverton Pointe?",
        a: "Yes. Let us know the community's access process and any rules about work hours when you book.",
      },
      {
        q: "Why is the back of my house greener than the front?",
        a: "Rear walls that face ponds, wetlands, or wooded buffers stay damp longer and get less sun, which is exactly where algae grows first.",
      },
    ],
    serviceNotes: {
      "house-washing": "New Hardeeville homes pick up construction dust, mud splash, and first-year algae fast. A gentle soft wash protects new siding while setting a clean baseline.",
      "driveway-concrete-cleaning": "Young driveways should never be etched by a wand held too close. A surface cleaner removes construction residue and early mildew evenly.",
      "soft-washing": "Rear walls facing ponds and wetland buffers in Hardeeville communities grow algae first. Soft washing kills it without risking fresh paint or siding.",
      "screened-porch-cleaning": "Screened porches in Latitude Margaritaville and Riverton Pointe catch pollen and pond-side mildew. Low pressure keeps new screens intact.",
    },
    image: "garage-driveway-freshly-pressure-washed.webp",
    imageAlt: "Bright concrete garage driveway freshly pressure washed at a newer home",
  },
  {
    slug: "ridgeland-sc",
    name: "Pressure Washing in Ridgeland, SC",
    shortName: "Ridgeland",
    cityName: "Ridgeland",
    county: "Jasper County",
    metaTitle: "Pressure Washing & House Washing in Ridgeland SC",
    metaDescription:
      "House washing, pressure washing, and driveway cleaning for Ridgeland homes and businesses. Same straight pricing as Bluffton. Call or text 843-321-9345.",
    headline: "Ridgeland properties, same No Games standard.",
    intro:
      "Ridgeland rounds out our core service area. Homes and commercial properties along the I-95 corridor deal with the same Lowcountry algae, mildew, and pollen as the coast, plus road film for properties near the highway. We bring the same straight pricing and proper methods to Ridgeland that we do in Bluffton and Hilton Head.",
    overview: [
      "Ridgeland is the county seat of Jasper County, a small town on the I-95 corridor surrounded by farmland, pine forest, and wooded lots. Homes here tend to sit on bigger, shadier lots than the coast, and that shade is what drives algae on siding, roofs, and driveways.",
      "Ridgeland jobs are a real mix: ranch homes, older farmhouses, newer subdivisions, churches, and storefronts. The method changes with the surface. Siding and roofs get a [soft wash](/services/soft-washing); concrete, brick, and block get [pressure washing](/services/pressure-power-washing) with a surface cleaner. Businesses can schedule around their hours.",
      "Ridgeland sits at the inland edge of our route, so we plan Ridgeland visits efficiently and can often bundle a few properties or services on the same day. If you are not sure whether you are in range, call or text and ask.",
    ],
    localIssues: [
      { title: "Road film", body: "Properties near I-95 and the main roads collect exhaust and road residue on top of the usual organic growth. It takes the right detergents to release it." },
      { title: "Mixed residential and commercial", body: "Ridgeland jobs range from ranch homes to storefronts. The method changes with the surface, and we price it straight either way." },
      { title: "Shaded rural lots", body: "Wooded lots around Ridgeland stay damp. Expect north walls and roof valleys to show growth first." },
      { title: "Older brick and block", body: "Many Ridgeland homes and buildings have brick or block walls that hold dark organic staining. They clean up well with pre-treatment and controlled pressure." },
    ],
    seasonal:
      "Inland Ridgeland gets the same spring pine pollen as the coast, and wooded lots hold moisture through the summer. A spring house wash and a summer concrete cleaning is a common schedule here.",
    communities: ["Knowles Island", "Custer Terrace"],
    topServices: ["house-washing", "pressure-power-washing", "driveway-concrete-cleaning", "fence-deck-cleaning"],
    faqs: [
      {
        q: "Do you serve Ridgeland businesses?",
        a: "Yes, for light commercial work like storefront walks, entries, and building exteriors. We can schedule around your business hours. See our [HOA and commercial page](/commercial-hoa-property-management).",
      },
      {
        q: "Do you charge more to come out to Ridgeland?",
        a: "Every quote is based on the property and the work, and you get one straight number before anything starts. Call or text with your address and what needs cleaning.",
      },
      {
        q: "Can you clean brick and block walls?",
        a: "Yes. Brick and block take a pre-treatment and controlled pressure well, and dark organic staining usually comes off dramatically.",
      },
      {
        q: "How often should a shaded Ridgeland home be washed?",
        a: "Usually every year. Wooded lots stay damp and grow algae faster than open ones, especially on north walls and in roof valleys.",
      },
    ],
    serviceNotes: {
      "house-washing": "Ridgeland homes on shaded, wooded lots grow algae on north walls first. A soft wash every year keeps it from setting in.",
      "pressure-power-washing": "Brick, block, and storefront concrete around Ridgeland take pre-treatment and controlled pressure well, including road film near I-95.",
      "driveway-concrete-cleaning": "Long rural driveways and walks are cleaned with a surface cleaner so the whole slab comes out even, not striped.",
      "fence-deck-cleaning": "Wood fences on Ridgeland's bigger lots go gray and green. Reduced pressure along the grain cleans them without splintering.",
    },
    image: "long-siding-wall-even-and-bright-after-washing.webp",
    imageAlt: "Long single-story siding wall clean and even after a house wash",
  },
];

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}
