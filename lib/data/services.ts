export type ServiceFAQ = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  icon: "home" | "droplets" | "roof" | "car" | "spray" | "porch" | "fence";
  tagline: string;
  /** <= 40 chars: the layout appends " | No BS Power Wash" */
  metaTitle: string;
  /** 140-158 chars */
  metaDescription: string;
  /** 40-70 word self-contained answer: what it is, how we do it, where */
  answer: string;
  description: string;
  /** longer explanation under the hero, 2-3 paragraphs, may contain [links](/path) */
  overview: string[];
  signs: string[];
  solves: string[];
  surfaces: string[];
  methodNote: string;
  process: { title: string; body: string }[];
  pricingFactors: string[];
  timing: string;
  prep: string[];
  faqs: ServiceFAQ[];
  relatedBlogSlugs: string[];
  images: string[];
  pairs: string[];
};

export const services: Service[] = [
  {
    slug: "house-washing",
    name: "House Washing in Bluffton & the Lowcountry",
    shortName: "House Washing",
    icon: "home",
    tagline: "Kill the streaks, not the siding.",
    metaTitle: "House Washing in Bluffton & Hilton Head SC",
    metaDescription:
      "Soft-wash house washing for vinyl, Hardie board, and stucco in Bluffton, Hilton Head, and Beaufort SC. Kills algae at the root. Free quote: 843-321-9345.",
    answer:
      "House washing is a low-pressure soft wash that removes algae, mildew, pollen, and grime from siding, trim, soffits, and gutters. No BS Power Wash applies a cleaning solution that kills the growth at the root, then rinses the house top to bottom at garden-hose pressure. It is safe for vinyl, fiber cement, stucco, and painted wood.",
    description:
      "Black streaks, green algae film, and that dull gray cast on your siding are living growth, not dirt. We wash Lowcountry homes with a soft-wash process that removes the growth at the root instead of blasting it with pressure your siding was never designed to take.",
    overview: [
      "In Bluffton, Hilton Head Island, and Beaufort, a house does not get dirty so much as it gets colonized. Algae and mildew ride in on humid air, settle on the shaded walls that never fully dry, and feed on the pollen that coats everything each spring. Left alone, that film darkens siding, stains trim, and eventually works into the texture of stucco and the grain of painted wood.",
      "A proper house wash fixes the cause, not just the look. We apply a cleaning solution matched to your siding and the type of growth, let it dwell long enough to kill the organisms, and rinse everything away at low pressure. That is the difference between a house that looks clean for a few weeks and one that stays clean for a year or more. If you want the full explanation of why pressure alone fails here, read [soft wash vs. pressure wash](/blog/soft-wash-vs-pressure-wash).",
      "A standard house wash covers the siding, trim, soffits, fascia, the outside face of the gutters, exterior doors, shutters, and the entry. Most homeowners pair it with a [driveway and concrete cleaning](/services/driveway-concrete-cleaning) so the whole front of the property comes back at once, and we can quote both in the same visit.",
    ],
    signs: [
      "Green or black film on the north and east walls, or anywhere shaded by trees",
      "Dark streaks running down from gutters, window corners, or the roofline",
      "Yellow-green pollen residue that does not rinse off with a hose",
      "White or chalky siding that leaves a residue on your hand (oxidation)",
      "An HOA appearance letter, a listing date coming up, or guests on the way",
    ],
    solves: [
      "Black and green algae streaks on vinyl, Hardie board, and stucco",
      "Mildew on shaded north and east walls that never dry out",
      "Oxidation dullness that makes a clean house look tired",
      "Cobwebs, pollen film, and wasp dirt around trim and soffits",
    ],
    surfaces: ["Vinyl siding", "Fiber cement (Hardie board)", "Stucco", "Painted wood", "Brick exteriors", "Soffits and fascia", "Gutter faces"],
    methodNote:
      "High pressure on siding forces water behind the boards, scars stucco, and strips paint. A proper house wash uses low pressure and the right cleaning solution so the chemistry does the work, not the nozzle.",
    process: [
      { title: "Walkaround", body: "We check siding type, problem walls, plants, outlets, and anything that needs extra care before a drop of water moves." },
      { title: "Soft-wash application", body: "A low-pressure cleaning solution is applied and given time to break down algae and mildew at the root." },
      { title: "Gentle rinse", body: "Everything is rinsed top to bottom at garden-hose-level pressure, including windows, trim, and entry areas." },
      { title: "Final check", body: "We walk the property with you and hit any spot that needs a second pass before we pack up." },
    ],
    pricingFactors: [
      "Size of the home and number of stories, which sets how much surface there is and how it is reached",
      "Siding material: stucco and textured surfaces take more dwell time and rinse than smooth vinyl",
      "How heavy the growth is, especially on long-neglected north walls",
      "Access: tight side yards, screened enclosures, steep grades, and landscaping that needs extra protection",
      "Add-ons in the same visit, like concrete, porches, or a roof, which are cheaper bundled than booked separately",
    ],
    timing:
      "Most single-family homes are washed in a few hours, and you do not need to be home as long as we can reach an outdoor spigot. Late winter through spring is the most popular window, because a clean house sheds the pollen season faster, but a soft wash works any time the temperature is above freezing.",
    prep: [
      "Close windows and doors, and make sure the outdoor spigots work",
      "Move cars out of the driveway if we are washing that side of the house",
      "Bring in pets, toys, and anything fragile on the porch or patio",
      "Tell us about known problem spots: leaks, loose siding, damaged screens, or delicate plants",
    ],
    faqs: [
      {
        q: "Will pressure washing damage my siding?",
        a: "It can, which is why we do not pressure wash siding. House washing is done with low pressure and a cleaning solution. You get a cleaner result with zero risk of water forced behind the siding or etched stucco.",
      },
      {
        q: "How often should a Lowcountry home be washed?",
        a: "Most homes in Bluffton and Hilton Head do well with a wash every 12 to 24 months. Heavily shaded lots and north-facing walls may need attention sooner because algae grows faster where surfaces stay damp. Our [cleaning calendar](/blog/lowcountry-exterior-cleaning-calendar) breaks down timing by season.",
      },
      {
        q: "Are the cleaning solutions safe for plants and pets?",
        a: "We wet down landscaping before, during, and after the wash and rinse everything thoroughly. Once the job is done and surfaces are dry, the yard is back to normal for kids and pets.",
      },
      {
        q: "Do I need to be home during a house wash?",
        a: "No. As long as we can reach a working outdoor spigot and any gates, we can wash the house while you are at work. We will text you when we arrive and when we finish, and walk it with you later if you want.",
      },
      {
        q: "Does a house wash clean the windows?",
        a: "The windows are rinsed as part of the wash, so the frames, sills, and glass come out much cleaner than before. It is not a streak-free interior and exterior window cleaning, and we will tell you that up front rather than surprise you.",
      },
      {
        q: "What about rust or orange stains on my siding?",
        a: "Orange streaks on Lowcountry siding usually come from irrigation water with high iron content, not algae, and they need a different treatment than a standard wash. Point them out when you ask for a quote and we will tell you honestly what can come off. See [why your house has orange stains](/blog/irrigation-rust-stains-lowcountry).",
      },
      {
        q: "Can you wash a house that is in an HOA community?",
        a: "Yes. A large share of our house washing is in Bluffton and Hilton Head HOA communities, and an appearance letter is one of the most common reasons people call. Read [what to do about an HOA letter](/blog/hoa-letter-exterior-cleaning).",
      },
    ],
    relatedBlogSlugs: ["why-lowcountry-homes-turn-green", "soft-wash-vs-pressure-wash", "hoa-letter-exterior-cleaning", "irrigation-rust-stains-lowcountry"],
    images: ["vinyl-siding-free-of-algae-after-a-soft-wash.webp", "long-siding-wall-even-and-bright-after-washing.webp", "garage-side-wall-bright-white-after-a-house-wash.webp"],
    pairs: ["siding-2022", "siding-green", "siding-wall", "siding-2023", "siding-may"],
  },
  {
    slug: "soft-washing",
    name: "Soft Washing: Deep Clean Without the Damage",
    shortName: "Soft Washing",
    icon: "droplets",
    tagline: "Chemistry does the work. Water just rinses.",
    metaTitle: "Soft Washing in Bluffton & Hilton Head SC",
    metaDescription:
      "Soft washing for roofs, stucco, siding, screens, and fences across Bluffton, Hilton Head, and Beaufort SC. Low pressure, longer-lasting clean. Call 843-321-9345.",
    answer:
      "Soft washing is an exterior cleaning method that uses low water pressure, similar to a garden hose, combined with a cleaning solution that kills algae, mildew, and bacteria. Because it kills the growth instead of blasting the surface, it is safe for roofs, stucco, painted wood, and screens, and the clean lasts longer than pressure alone.",
    description:
      "Soft washing is the professional answer for delicate exterior surfaces: low pressure plus a purpose-mixed cleaning solution that kills algae, mildew, and bacteria instead of just smearing them around. It cleans deeper and the results last longer than pressure alone.",
    overview: [
      "Soft washing is not a weaker pressure wash. It is a different method built for the surfaces that make up most of a Lowcountry home: shingles, stucco, painted siding, screens, and wood. The cleaning solution does the heavy lifting. The water only carries it on and rinses it off.",
      "That matters here because most of what makes a house look dirty in Bluffton and Hilton Head is alive. Algae, mildew, and the bacteria behind black roof streaks all have roots in the surface. Pressure shears off the visible top layer and leaves the rest to regrow. A soft wash kills the organism, which is why a soft-washed wall or roof stays clean noticeably longer.",
      "We use soft washing on [houses](/services/house-washing), [roofs](/services/roof-cleaning), [screened porches](/services/screened-porch-cleaning), and [fences](/services/fence-deck-cleaning), and as a pre-treatment on concrete before the pressure pass. If you are not sure which method your surface needs, our [exterior cleaning planner](/tools/exterior-cleaning-planner) sorts it out in under a minute.",
    ],
    signs: [
      "Growth that came right back after a pressure washing",
      "Black streaks on the roof or green film on stucco and painted wood",
      "Surfaces you are nervous about blasting: screens, older paint, soft mortar, tabby",
      "Mildew speckling on fences, railings, or porch ceilings",
    ],
    solves: [
      "Organic growth that comes right back after a blast-and-go pressure job",
      "Surfaces that cannot handle high PSI: roofs, stucco, painted wood, screens",
      "Black roof streaks caused by Gloeocapsa magma algae",
      "Embedded grime in textured or porous surfaces",
    ],
    surfaces: ["Roof shingles and metal", "Stucco and EIFS", "Vinyl and painted siding", "Screened enclosures", "Fences and wood", "Tabby and older masonry"],
    methodNote:
      "Pressure removes the visible top layer of growth and leaves the roots alive. Soft washing kills the organism, which is why soft-washed surfaces typically stay clean far longer between services.",
    process: [
      { title: "Surface assessment", body: "We identify the surface material and the type of growth so the solution strength matches the job, not a guess." },
      { title: "Protect and pre-wet", body: "Plants, grass, and sensitive areas are watered down so the solution never sits on your landscaping." },
      { title: "Low-pressure application", body: "The cleaning mix is applied at low pressure and allowed to dwell so it can kill growth at the root." },
      { title: "Rinse and neutralize", body: "Surfaces and landscaping are rinsed clean. You get the result of a deep clean with none of the pressure risk." },
    ],
    pricingFactors: [
      "Which surfaces are being treated and how many square feet they cover",
      "Height and access: two-story walls and roofs take more setup than a single-story wall",
      "Severity of growth and how long it has been since the last cleaning",
      "Landscaping that needs extra protection close to the treated surfaces",
    ],
    timing:
      "Soft washing is weather dependent more than season dependent. We avoid treating in direct midday heat or right before a heavy rain so the solution has time to work. A typical home exterior is a half-day job; roofs and large properties can take longer.",
    prep: [
      "Close windows and doors on the sides being treated",
      "Move potted plants, cushions, and pet bowls off the patio",
      "Make sure an outdoor spigot is working and reachable",
      "Point out delicate plants or anything you want left completely dry",
    ],
    faqs: [
      {
        q: "Is soft washing just a weak pressure wash?",
        a: "No. It is a different method entirely. The cleaning solution does the heavy lifting at low pressure, so it is both safer for the surface and more effective against living growth.",
      },
      {
        q: "How long do soft-wash results last?",
        a: "Because the growth is killed rather than scattered, soft-washed roofs and siding typically stay clean much longer than surfaces cleaned with pressure alone. Shade, tree cover, and how close you are to the water still set the pace.",
      },
      {
        q: "What surfaces need soft washing instead of pressure?",
        a: "Roof shingles, stucco, EIFS, painted wood, older mortar, screens, and anything with a finish that can etch or strip. When in doubt, soft wash is the safe call.",
      },
      {
        q: "Does soft washing use bleach?",
        a: "Most professional soft-wash solutions are built on sodium hypochlorite, the same active ingredient as household bleach, mixed to the strength the surface and growth call for, along with a surfactant so it clings. It is diluted, applied at low pressure, and rinsed, with plants watered before and after.",
      },
      {
        q: "Can soft washing hurt my plants?",
        a: "Not when it is done carefully. We soak plants and grass before the solution goes on, keep overspray off them, and rinse them again afterward. That is standard on every job, not an add-on.",
      },
      {
        q: "Is soft washing better than pressure washing?",
        a: "For delicate and organic-growth surfaces, yes. For hard flatwork like concrete driveways, pressure through a surface cleaner is the right tool. Most homes need both, which is why we match the method to each surface. More in [soft wash vs. pressure wash](/blog/soft-wash-vs-pressure-wash).",
      },
    ],
    relatedBlogSlugs: ["soft-wash-vs-pressure-wash", "black-streaks-on-roof", "why-lowcountry-homes-turn-green"],
    images: ["metal-roof-with-grime-streaks-being-treated-during-a-roof-cleaning.webp", "white-metal-roof-being-soft-washed.webp", "wood-fence-boards-clean-after-washing.webp"],
    pairs: ["fence-algae", "siding-green"],
  },
  {
    slug: "roof-cleaning",
    name: "Roof Cleaning Without the Pressure",
    shortName: "Roof Cleaning",
    icon: "roof",
    tagline: "Those black streaks are algae. We evict them.",
    metaTitle: "Roof Cleaning in Bluffton & Hilton Head SC",
    metaDescription:
      "Low-pressure roof cleaning that removes black streaks and algae from shingle and metal roofs in Bluffton, Hilton Head, and Beaufort SC. Free quote: 843-321-9345.",
    answer:
      "Roof cleaning removes the black streaks, green algae, and mildew that grow on Lowcountry roofs. No BS Power Wash cleans shingle roofs with a low-pressure soft-wash treatment, never a pressure washer, because high pressure strips the protective granules from asphalt shingles. Metal roofs are treated and rinsed the same day.",
    description:
      "The black streaks running down Lowcountry roofs are a living algae called Gloeocapsa magma, and it eats the limestone filler in your shingles. We clean roofs with a low-pressure soft-wash method: no high pressure, no stripped granules, no guesswork about your warranty.",
    overview: [
      "If your roof has dark streaks running down from the ridge, it is not dirt, age, or shingle failure. It is Gloeocapsa magma, a cyanobacteria (commonly called roof algae) that spreads on airborne spores and feeds on the limestone filler in asphalt shingles. It thrives in exactly the warm, humid conditions we live with in the Lowcountry, and it shows up first on the north and shaded slopes.",
      "The streaks are more than cosmetic. Algae holds moisture against the shingles and the dark staining absorbs heat. It also makes a roof look older than it is, which costs you at listing time and draws HOA letters. The fix is a soft-wash treatment that kills the colony at the root. The Asphalt Roofing Manufacturers Association advises against pressure washing asphalt shingles, and we never do it.",
      "Metal roofs are a little different. They grow a dull green-gray film rather than streaks, and they can be rinsed the same day, so you see the full result before we leave. Read [why the black streaks come back](/blog/black-streaks-on-roof) and [whether it is ever safe to pressure wash a roof](/blog/can-you-pressure-wash-a-roof) for the full detail.",
    ],
    signs: [
      "Black or dark gray streaks running down the roof slope",
      "Green film on metal roof panels or along the gutter line",
      "Moss or lichen patches on shaded slopes",
      "A roof that looks noticeably older than the rest of the house",
      "An upcoming inspection, listing, or HOA review",
    ],
    solves: [
      "Black streaking and staining on shingle roofs",
      "Green algae and mildew on metal roofs",
      "Roof discoloration that drags down curb appeal and listing photos",
      "Growth that shortens shingle life by holding moisture",
    ],
    surfaces: ["Asphalt shingles", "Metal roofing", "Tile (method adjusted per material)"],
    methodNote:
      "Never let anyone pressure wash a shingle roof. High pressure strips the granules that protect the shingle and can create warranty problems. The correct method is a low-pressure soft wash, which is the approach the roofing industry itself recommends.",
    process: [
      { title: "Roof inspection", body: "We check the roof material, pitch, and the extent of the growth, and flag anything that looks like a repair issue rather than a cleaning issue." },
      { title: "Property protection", body: "Gutters, plants, and surrounding surfaces are pre-wet and managed so runoff is controlled the whole time." },
      { title: "Soft-wash treatment", body: "The roof is treated from the ladder or ridge line with a low-pressure application that kills the algae at the root." },
      { title: "Rinse and review", body: "Metal roofs are rinsed the same day. On shingles, the treatment finishes the job as it dries, and we confirm the result with you." },
    ],
    pricingFactors: [
      "Roof size and the number of slopes, valleys, and dormers",
      "Pitch and height: steep or tall roofs need more setup and safety equipment",
      "Material: shingle, metal, and tile each get a different approach",
      "How heavy the streaking is and whether moss or lichen is present",
      "Landscaping and surfaces below that need protection from runoff",
    ],
    timing:
      "Most residential roofs are treated in a single visit. On shingles, the dead algae continues to fade over the following days and weeks as weather rinses it away, so the final result shows up after a few rains. Fall and winter are ideal because cooler surfaces let the treatment dwell longer.",
    prep: [
      "Let us know about any known leaks, loose shingles, or recent roof work",
      "Move cars away from the drip line and out of the driveway",
      "Clear patio furniture from under the eaves",
      "Make sure an outdoor spigot is working",
    ],
    faqs: [
      {
        q: "Will cleaning damage my shingles?",
        a: "Not with the right method. We never use high pressure on shingles. The soft-wash treatment is the approach the roofing industry recommends for exactly this problem.",
      },
      {
        q: "Do the black streaks come back?",
        a: "Eventually, yes, because the algae is airborne and the Lowcountry climate feeds it. A proper soft wash kills the existing colony at the root, so a treated roof typically stays clean for years rather than months.",
      },
      {
        q: "Can you clean a metal roof?",
        a: "Yes. Metal roofs in this area grow a dull green-gray film, and they clean up dramatically. We wash and rinse them same-day so you see the full result before we leave.",
      },
      {
        q: "Why do the streaks show up on one side of my roof first?",
        a: "The north-facing and shaded slopes stay damp longest after dew and rain, which is exactly what the algae needs. That side usually streaks first and worst. Sunny slopes still carry spores and catch up over time.",
      },
      {
        q: "Do you walk on the roof?",
        a: "Only when it is necessary and safe for the roof and the crew. Many roofs can be treated from ladders and the edges. We decide based on pitch, material, and condition, and we will flag any soft spots or damage we notice.",
      },
      {
        q: "Is it safe to pressure wash a roof myself?",
        a: "We strongly advise against it. Beyond the fall risk, high pressure strips shingle granules and can push water under the shingles. Read [can you pressure wash a roof](/blog/can-you-pressure-wash-a-roof) before you rent a machine.",
      },
      {
        q: "Will roof cleaning help when I sell my house?",
        a: "Usually, yes. Black streaks make a roof look old in listing photos, and inspectors and buyers notice them from the street. A cleaned roof removes the question. See [exterior cleaning before listing](/blog/exterior-cleaning-before-listing-your-home).",
      },
    ],
    relatedBlogSlugs: ["black-streaks-on-roof", "can-you-pressure-wash-a-roof", "soft-wash-vs-pressure-wash"],
    images: ["white-metal-roof-being-soft-washed.webp", "metal-roof-with-grime-streaks-being-treated-during-a-roof-cleaning.webp"],
    pairs: [],
  },
  {
    slug: "driveway-concrete-cleaning",
    name: "Driveway & Concrete Cleaning",
    shortName: "Driveway & Concrete",
    icon: "car",
    tagline: "Concrete is where pressure belongs.",
    metaTitle: "Driveway Cleaning in Bluffton & Hilton Head",
    metaDescription:
      "Driveway, walkway, paver, and pool deck cleaning in Bluffton, Hilton Head, and Beaufort SC. Even, streak-free results with surface cleaners. Call 843-321-9345.",
    answer:
      "Driveway and concrete cleaning removes mildew, algae, tire marks, and ground-in grime from driveways, walkways, patios, pavers, and pool decks. No BS Power Wash pre-treats the surface, cleans it with a rotary surface cleaner for an even finish without stripes, then details the edges and rinses everything clean.",
    description:
      "Driveways, walkways, patios, pool decks, and pavers take the most abuse on your property: tire marks, mildew, algae slick, rust spots, and years of ground-in grime. We clean concrete with professional surface cleaners for an even, streak-free finish, not zebra stripes.",
    overview: [
      "Concrete is the biggest visible surface on most Lowcountry properties, and it is the one that ages fastest. Shaded slabs grow black mildew and green algae, pool decks turn slick, pavers darken and lose their color, and driveways collect tire marks and drips. Because concrete is porous, the growth lives inside the surface, not just on top of it.",
      "Concrete can take real pressure, but how it is applied decides whether you get a clean slab or a striped one. We pre-treat to loosen the organic growth, then run a rotary surface cleaner in overlapping passes so the whole slab cleans evenly. Edges, steps, and joints get detailed by hand, and the dirty water gets rinsed away so it does not dry back onto the surface.",
      "Pavers get extra care so the joint sand stays put. Read [how to clean pavers without losing the joint sand](/blog/paver-cleaning-joint-sand) and [why shaded concrete gets slippery](/blog/slippery-concrete-lowcountry) for the detail behind the method.",
    ],
    signs: [
      "Black or green patches in shaded areas and along the edges of the slab",
      "Walkways or pool decks that feel slick when wet",
      "Pavers that have turned dark and lost their original color",
      "Tire tracks, drip stains, and a dull gray cast across the driveway",
      "Stripes or swirl marks from a previous DIY job",
    ],
    solves: [
      "Black mildew and algae film that turns shaded concrete slick",
      "Tire tracks, drips, and ground-in dirt on driveways",
      "Mottled, darkened pavers with grime in the joints",
      "Slippery pool decks and patios that look older than they are",
    ],
    surfaces: ["Concrete driveways", "Walkways and sidewalks", "Paver patios and paths", "Pool decks", "Porch and entry slabs", "Curbs and garage aprons"],
    methodNote:
      "A wand alone leaves stripes and missed patches. We use a rotary surface cleaner for the main passes so the whole slab cleans evenly, then detail edges and rinse everything down.",
    process: [
      { title: "Prep", body: "Vehicles, planters, and furniture are moved or worked around, and loose debris is cleared." },
      { title: "Pre-treatment", body: "A cleaning solution is applied to break down the organic growth and lift the grime before the pressure pass." },
      { title: "Surface cleaning", body: "A rotary surface cleaner makes overlapping passes for a uniform finish across the whole slab." },
      { title: "Detail and rinse", body: "Edges, corners, and joints get a wand pass, then everything is rinsed clean so no dirty water dries back onto the surface." },
    ],
    pricingFactors: [
      "Total square footage of driveway, walks, patio, and pool deck",
      "Concrete versus pavers: pavers take more care around the joints",
      "Severity of staining, and whether rust, oil, or irrigation stains need spot treatment",
      "Obstacles: furniture, planters, cars, and tight side yards",
    ],
    timing:
      "A typical driveway and front walk is done in a couple of hours, and you can drive and walk on it as soon as it dries. Shaded concrete regrows fastest, so most Lowcountry homeowners clean it once a year, twice under heavy tree cover. See [how often to clean your driveway](/blog/how-often-clean-driveway-lowcountry).",
    prep: [
      "Move cars off the driveway and out of the garage apron",
      "Clear doormats, planters, and furniture from walkways and patios",
      "Pick up toys and anything small in the work area",
      "Tell us about any cracks, loose pavers, or recent sealing",
    ],
    faqs: [
      {
        q: "Why does my concrete turn black in the shade?",
        a: "That is mildew and algae feeding on moisture and organic debris. Shaded Lowcountry concrete stays damp, so it grows fast. Cleaning plus sunlight keeps it under control.",
      },
      {
        q: "Will cleaning make my old concrete look new?",
        a: "It will look dramatically better. Cleaning removes the growth and grime, which is most of what makes concrete look old. Stains that have chemically altered the concrete itself, like deep rust or oil, improve but may not vanish completely.",
      },
      {
        q: "Is it safe for pavers and their joint sand?",
        a: "Yes, with the right approach. We adjust pressure and technique for pavers so the surface comes clean without blasting out the joints or chipping the faces.",
      },
      {
        q: "Can you remove oil stains from my driveway?",
        a: "Oil and transmission drips usually lighten a lot but often leave a shadow, because oil soaks deep into the concrete. We will spot-treat them and tell you honestly what to expect before we start.",
      },
      {
        q: "Will pressure washing leave lines in my driveway?",
        a: "Not the way we do it. Lines come from a wand held too close or uneven passes. A rotary surface cleaner keeps the distance and pressure constant, which is why the finish comes out even.",
      },
      {
        q: "How soon can I drive on it?",
        a: "As soon as it dries, usually within an hour or two on a sunny day. Cleaning does not change the concrete, so there is no cure time unless you choose to seal it afterward.",
      },
    ],
    relatedBlogSlugs: ["slippery-concrete-lowcountry", "paver-cleaning-joint-sand", "how-often-clean-driveway-lowcountry", "diy-pressure-washing-mistakes"],
    images: ["garage-driveway-freshly-pressure-washed.webp", "pool-deck-clean-and-uniform-after-washing.webp", "paver-patio-bright-and-clean-after-washing.webp"],
    pairs: ["paver-walkway", "paver-patio", "front-walk", "porch-landing", "pool-deck", "patio-screened"],
  },
  {
    slug: "pressure-power-washing",
    name: "Pressure & Power Washing",
    shortName: "Pressure Washing",
    icon: "spray",
    tagline: "Full pressure where it belongs. None where it does not.",
    metaTitle: "Pressure Washing in Bluffton & Hilton Head",
    metaDescription:
      "Pressure and power washing for concrete, brick, block walls, and commercial flatwork in Bluffton, Hilton Head, and Beaufort SC. Free quote: 843-321-9345.",
    answer:
      "Pressure washing uses high-pressure water to clean hard, durable surfaces like concrete, brick, block, and stone. Power washing is the same idea with heated water. No BS Power Wash uses pressure only where the surface can take it, pre-treats organic growth first, and soft washes anything delicate like siding, roofs, and screens.",
    description:
      "Pressure washing and power washing use high-pressure water to clean hard, durable surfaces. It is the right tool for concrete, brick, and heavy buildup, and the wrong tool for roofs, siding, and screens. We match the method to the material so you get maximum clean with zero damage.",
    overview: [
      "Pressure is a tool, and like any tool it is great at some jobs and destructive at others. On concrete, brick, block walls, stone, and equipment pads, high pressure through the right equipment removes years of grime in a single visit. On a shingle roof or stucco wall, the same pressure strips granules, scars finishes, and drives water where it should never go.",
      "Our job is knowing the difference before the trigger is pulled. Every pressure job starts with a material check and a pre-treatment that loosens organic growth so the pressure pass is faster and more even. Flatwork gets a rotary surface cleaner, walls and steps get controlled wand work, and wood gets reduced pressure so the grain does not fur.",
      "We also handle light commercial work: storefront walkways, entries, dumpster pads, and common areas for HOAs and property managers. Learn more on our [HOA and commercial page](/commercial-hoa-property-management).",
    ],
    signs: [
      "Heavy buildup on concrete, brick, or block that a hose will not touch",
      "Red clay, mud, or construction residue on walks and lower walls",
      "Dark organic staining on block retaining walls or garden walls",
      "Commercial entries and walkways that look worn by foot traffic",
    ],
    solves: [
      "Heavy grime and buildup on hard surfaces",
      "Mud, clay, and debris tracked onto concrete and brick",
      "Weathered, gray wood on fences that needs a controlled wash",
      "Commercial flatwork: walkways, entries, and pads",
    ],
    surfaces: ["Concrete and exposed aggregate", "Brick and block walls", "Stone and masonry", "Fences (controlled pressure)", "Equipment pads and curb lines", "Storefront walkways and entries"],
    methodNote:
      "Pressure is a tool, not a personality trait. Durable flatwork gets full pressure through a surface cleaner. Anything delicate gets soft washed. The skill is knowing which is which before the trigger is pulled.",
    process: [
      { title: "Material check", body: "We confirm the surface can take pressure and choose the tip, distance, and PSI accordingly." },
      { title: "Pre-treat", body: "Organic growth and heavy grime get a cleaning-solution pre-treatment so the pressure pass is faster and more even." },
      { title: "Clean", body: "Surface cleaners and wand work in overlapping passes, with extra attention on joints, edges, and stained areas." },
      { title: "Rinse and tidy", body: "All runoff and lifted debris are rinsed away, and the area is left clean, not just the slab." },
    ],
    pricingFactors: [
      "Square footage and the type of surface",
      "Level of buildup, and whether specialty stains need spot treatment",
      "Water access and where runoff can safely go",
      "For commercial work: scheduling around business hours and foot traffic",
    ],
    timing:
      "Residential pressure jobs are usually finished in a few hours. Commercial and common-area work is scheduled around business hours and resident traffic so nobody is walking through wet work areas.",
    prep: [
      "Clear the work area of vehicles, furniture, and mats",
      "Confirm access to an outdoor water source",
      "For businesses: tell us the hours and any areas that must stay open",
      "Flag any loose stone, cracked concrete, or delicate nearby surfaces",
    ],
    faqs: [
      {
        q: "What is the difference between pressure washing and power washing?",
        a: "Power washing adds heat to the water. For most residential work the terms are used interchangeably, and the real question is always the same: is this surface a pressure surface or a soft-wash surface.",
      },
      {
        q: "Can pressure washing damage concrete?",
        a: "Done wrong, yes: too much pressure too close can etch the cream layer off the slab. Done right, with a surface cleaner at the correct PSI, it is the safest and most effective way to clean concrete.",
      },
      {
        q: "Do you clean wood fences with pressure?",
        a: "With controlled, reduced pressure and the right tip, yes. Gray, weathered fence boards clean up well, but blasting soft wood at full pressure will fur and splinter it, so the pressure is dialed down for wood. See [fence and deck cleaning](/services/fence-deck-cleaning).",
      },
      {
        q: "Do you do commercial pressure washing?",
        a: "Yes, for light commercial work like storefront walks, entries, dumpster pads, and HOA common areas across the Lowcountry. Call or text with the property and what needs cleaning and we will give you a straight answer on fit and timing.",
      },
      {
        q: "Should I rent a pressure washer instead?",
        a: "You can, but read [the seven DIY mistakes](/blog/diy-pressure-washing-mistakes) first. Etched concrete, water behind siding, and stripped roof granules cost more to fix than a professional wash costs to begin with.",
      },
    ],
    relatedBlogSlugs: ["soft-wash-vs-pressure-wash", "diy-pressure-washing-mistakes", "how-to-choose-pressure-washing-company"],
    images: ["rotary-surface-cleaner-working-a-side-walkway.webp", "concrete-pad-being-cleaned-with-pressure-washing-equipment-on-site.webp", "pressure-washing-rig-set-up-at-a-large-home-driveway-project.webp"],
    pairs: ["front-walk", "paver-walkway"],
  },
  {
    slug: "fence-deck-cleaning",
    name: "Fence & Deck Cleaning",
    shortName: "Fence & Deck Cleaning",
    icon: "fence",
    tagline: "Gray and green wood, brought back without the splinters.",
    metaTitle: "Fence & Deck Cleaning in Bluffton SC",
    metaDescription:
      "Fence and deck cleaning for wood, vinyl, and composite in Bluffton, Hilton Head, and Beaufort SC. Removes algae and mildew without furring the wood. 843-321-9345.",
    answer:
      "Fence and deck cleaning removes green algae, black mildew, and gray weathering from wood, vinyl, and composite boards. No BS Power Wash uses a soft-wash pre-treatment and reduced, controlled pressure on wood so the grain is not furred or splintered, then rinses the boards and surrounding landscaping clean.",
    description:
      "Wood fences and decks in the Lowcountry go green on the shaded side and gray everywhere else. We clean them with a soft-wash pre-treatment and controlled, reduced pressure so the boards come back without the furring, splintering, and gouges a full-blast pressure job leaves behind.",
    overview: [
      "Fences and decks sit in the worst spot on the property: close to the ground, often in shade, and splashed by irrigation. In Bluffton and Hilton Head, that means green algae on the side that never sees sun, black mildew in the grain, and a gray weathered cast on everything else.",
      "Wood is soft. A pressure washer held too close raises the grain, leaves gouges, and splinters the edges, and the damage looks worse than the dirt did. We treat wood as a soft-wash surface first: a cleaning solution breaks down the growth, then reduced pressure and the right tip lift it off along the grain. Vinyl and composite get the same gentle approach.",
      "If you plan to stain or seal, cleaning is the step that makes the finish last. Clean, dry wood takes stain evenly; dirty, mildewed wood does not. Read [how to clean a fence or deck without wrecking the wood](/blog/fence-deck-cleaning-without-damage) for the full explanation.",
    ],
    signs: [
      "Green algae or black mildew on the shaded side of the fence",
      "Deck boards that feel slick after rain or morning dew",
      "Gray, weathered wood that makes the whole yard look tired",
      "Old stain that is blotchy, peeling, or holding dirt",
      "You plan to stain or seal and need a clean base",
    ],
    solves: [
      "Green algae and black mildew on wood and vinyl fencing",
      "Slippery deck boards and stair treads",
      "Gray weathering that dulls the wood",
      "Grime buildup before staining or sealing",
    ],
    surfaces: ["Wood privacy fences", "Vinyl fencing", "Wood decks and stairs", "Composite decking", "Railings and gates", "Pergolas and arbors"],
    methodNote:
      "Wood is not concrete. Full pressure raises the grain and gouges the boards. We soft-wash the growth first, then use reduced pressure along the grain so the wood comes back clean and smooth.",
    process: [
      { title: "Board check", body: "We look at the wood type, age, existing stain, and any loose or rotted boards before cleaning." },
      { title: "Protect and pre-treat", body: "Plants along the fence line are soaked, then a cleaning solution is applied to break down algae and mildew." },
      { title: "Controlled cleaning", body: "Reduced pressure and a wide tip work along the grain to lift the growth without furring the wood." },
      { title: "Rinse and dry", body: "Boards and landscaping are rinsed. If you plan to stain, we tell you how long to let the wood dry first." },
    ],
    pricingFactors: [
      "Linear feet of fence and its height, and whether both sides are cleaned",
      "Deck square footage, plus stairs, railings, and lattice",
      "Wood versus vinyl versus composite",
      "How much growth there is and how close plants are to the boards",
    ],
    timing:
      "Most fences and decks are done in a few hours. Wood needs time to dry before any stain or sealer goes on, usually a couple of dry days, so plan staining after the cleaning rather than the same day.",
    prep: [
      "Move furniture, grills, and planters off the deck",
      "Open gates and make sure we can reach both sides of the fence if needed",
      "Bring pets inside for the duration",
      "Tell us if you plan to stain afterward so we can time the cleaning",
    ],
    faqs: [
      {
        q: "Will pressure washing damage my fence?",
        a: "Full pressure can. It raises the grain, splinters edges, and leaves gouge marks. We pre-treat with a cleaning solution and use reduced, controlled pressure along the grain, which cleans the wood without wrecking it.",
      },
      {
        q: "Can you clean vinyl fencing?",
        a: "Yes. Vinyl fences in the Lowcountry grow green algae on the shaded side, and they clean up very well with a soft wash and a gentle rinse.",
      },
      {
        q: "Should I stain or seal after cleaning?",
        a: "If the wood is bare or the old finish is failing, yes, and cleaning first is what makes the stain soak in evenly. Let the wood dry fully, usually a couple of dry days, before applying anything.",
      },
      {
        q: "Do you clean composite decks?",
        a: "Yes, with low pressure and a cleaning solution. Composite does not rot like wood, but it grows mildew and algae on the surface and in the texture, especially in shade.",
      },
    ],
    relatedBlogSlugs: ["fence-deck-cleaning-without-damage", "diy-pressure-washing-mistakes", "soft-wash-vs-pressure-wash"],
    images: ["wood-fence-boards-clean-after-washing.webp", "long-white-deck-boards-clean-after-washing.webp", "weathered-gray-wood-fence-with-mildew-before-cleaning.webp"],
    pairs: ["fence-algae"],
  },
  {
    slug: "screened-porch-cleaning",
    name: "Screened Porch & Enclosure Cleaning",
    shortName: "Porch Cleaning",
    icon: "porch",
    tagline: "Pollen, mildew, and bug dirt: gone.",
    metaTitle: "Screened Porch Cleaning in Bluffton SC",
    metaDescription:
      "Screened porch and lanai cleaning in Bluffton, Hilton Head, and Beaufort SC. Low-pressure wash for screens, frames, ceilings, and floors. Call 843-321-9345.",
    answer:
      "Screened porch cleaning removes pollen, mildew, cobwebs, and salt film from screen mesh, aluminum frames, ceilings, and porch floors. No BS Power Wash washes enclosures at low pressure with a mild cleaning solution so screens do not tear or pop out of their spline, then rinses inside and out and cleans the floor.",
    description:
      "Screened porches are the best rooms in a Lowcountry house, and the dirtiest. Screens trap pollen, mildew creeps across the frames, and the floor collects everything the yard throws at it. We clean and rinse screened enclosures gently so the screens, frames, and floors all come back at once.",
    overview: [
      "The screened porch is where Lowcountry life actually happens, and it takes a beating for it. Every spring the screens catch a season of pine and oak pollen. All summer, humid air sits against the frames and ceilings where mildew follows. Near the water on Hilton Head or the Beaufort riverfront, a sticky salt film settles over everything.",
      "Screens are the most delicate surface on the house. High pressure stretches mesh, tears it, or pops the spline right out of the frame, and the aluminum frames dent and lose their finish. We wash enclosures at low pressure with a mild solution, use soft brush work where the frames need it, and rinse inside and out so no residue dries on the screens.",
      "Porch floors get whatever their material calls for, from a soft rinse on painted floors to a full [concrete cleaning](/services/driveway-concrete-cleaning) on slab floors. Timing matters too; see [screened porch cleaning in the Lowcountry](/blog/screened-porch-pollen-mildew-cleaning) for when to schedule around pollen season.",
    ],
    signs: [
      "A yellow-green pollen film you can see from the yard",
      "Gray or black speckling on the frames, rails, or ceiling",
      "Cobwebs and insect debris packed into the corners",
      "A floor that is slick or stained in the corners",
      "Screens that look cloudy even on a sunny day",
    ],
    solves: [
      "Green pollen film caked into screen mesh every spring",
      "Mildew on aluminum frames, rails, and ceiling panels",
      "Dirty porch floors, drips, and tracked-in grime",
      "Cobwebs and insect debris in corners and ceiling lines",
    ],
    surfaces: ["Screen mesh and spline", "Aluminum frames and rails", "Porch floors: concrete, tile, painted", "Ceiling panels and beams", "Pool cages and lanais"],
    methodNote:
      "Screens tear under pressure and frames dent. Enclosures are washed with low pressure and soft bristle work where needed, then rinsed inside and out so no residue is left behind on the screens.",
    process: [
      { title: "Furniture and prep", body: "Furniture is shifted or covered and anything sensitive is moved before washing starts." },
      { title: "Gentle wash", body: "Frames, screens, and ceilings are washed with a mild solution at low pressure so the mesh and finishes stay intact." },
      { title: "Floor cleaning", body: "The porch floor gets the appropriate treatment for its material, from soft rinse to a full concrete clean." },
      { title: "Final rinse", body: "Everything is rinsed top to bottom, inside and out, so the porch is ready to use as soon as it dries." },
    ],
    pricingFactors: [
      "Size of the enclosure and the height of the screen walls",
      "Floor material and how much cleaning it needs",
      "Furniture, electronics, and fixtures that need to be moved or protected",
      "Whether it is bundled with a house wash or concrete cleaning",
    ],
    timing:
      "Most screened porches are cleaned in a couple of hours and are usable as soon as they dry. Late April, after the worst of the pollen drop, is the sweet spot; a fall rinse clears summer mildew and salt before the holidays.",
    prep: [
      "Bring in cushions, rugs, electronics, and anything that should stay dry",
      "Close the door into the house and any windows that open onto the porch",
      "Point out torn screens or loose spline so we can work around them",
      "Tell us about ceiling fans, speakers, or TVs mounted on the porch",
    ],
    faqs: [
      {
        q: "Will the cleaning solution damage my screens?",
        a: "No. Screens are washed at low pressure with a mild mix, which is exactly what the mesh and spline can handle. High pressure is what damages screens, and we do not use it on enclosures.",
      },
      {
        q: "How often should a screened porch be cleaned?",
        a: "Once a year after pollen season is the sweet spot for most Lowcountry porches. Porches near trees, water, or marsh may want a mid-season rinse as well.",
      },
      {
        q: "Can you clean the porch ceiling and fans too?",
        a: "Ceiling panels and beams, yes. We rinse around fans carefully but do not wash electrical fixtures directly; we will flag anything that needs an electrician rather than a hose.",
      },
      {
        q: "Do you clean pool cages and lanais?",
        a: "Yes. Pool enclosures get the same low-pressure approach as screened porches, plus attention to the pool deck below so the dirty rinse water does not end up in the pool.",
      },
      {
        q: "Can you fix torn screens?",
        a: "We clean; we do not rescreen. We will point out tears and loose spline we notice so you can get them repaired, and we will work gently around them during the wash.",
      },
    ],
    relatedBlogSlugs: ["screened-porch-pollen-mildew-cleaning", "pollen-season-exterior-cleaning", "why-lowcountry-homes-turn-green"],
    images: ["screened-patio-concrete-floor-clean-after-washing.webp", "long-covered-porch-floor-clean-and-glossy-after-washing.webp", "white-porch-railing-freshly-cleaned-after-washing.webp"],
    pairs: ["patio-screened", "porch-landing"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
