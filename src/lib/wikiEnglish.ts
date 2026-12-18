import { getAllWikiPlants, type WikiPlant } from "./wikiData"

export interface EnglishWikiProblem {
  problem: string
  cause: string
  solution: string
  severity: "low" | "medium" | "high"
}

export interface EnglishWikiTranslation {
  faSlug: string
  enSlug: string
  titleName: string
  origin: string
  category: string
  description: string
  difficulty: "Easy" | "Moderate" | "Expert"
  growthRate: "Slow" | "Moderate" | "Fast"
  tags: string[]
  lightLevel: string
  lightDescription: string
  windowPlacement: string
  wateringSchedule: string
  wateringDescription: string
  temperatureRange: string
  soilType: string
  soilDescription: string
  drainageTips: string
  petSafety: string
  toxicPrinciples?: string
  commonProblems: EnglishWikiProblem[]
}

export interface EnglishWikiPlant extends WikiPlant {
  enSlug: string
  en: EnglishWikiTranslation
}

const ENGLISH_WIKI_TRANSLATIONS: Record<string, Omit<EnglishWikiTranslation, "faSlug">> = {
  "سانسوریا": {
    enSlug: "snake-plant",
    titleName: "Snake Plant (Sansevieria)",
    origin: "West Africa (Nigeria to Congo)",
    category: "Hardy & Air-Purifying",
    description:
      "Snake Plant (Dracaena trifasciata) is one of the toughest indoor plants in the world. Its upright architectural sword-like leaves store water in underground rhizomes, making it resilient to dry indoor air, missed waterings, and dim corners.",
    difficulty: "Easy",
    growthRate: "Slow",
    tags: ["Low Light", "Beginner-Friendly", "Air Purifying", "Drought Tolerant"],
    lightLevel: "Low light to bright indirect sun",
    lightDescription:
      "Thrives in bright filtered light with fastest pup production, yet survives surprisingly well in dim offices and hallways.",
    windowPlacement: "1–3 meters from an east, north, or shaded south window",
    wateringSchedule: "Allow soil to dry out completely (every 10–14 days)",
    wateringDescription:
      "Overwatering is the number-one killer of Sansevieria. Wait until the entire rootball feels dry before watering thoroughly and draining excess water.",
    temperatureRange: "15°C – 28°C (59°F – 82°F)",
    soilType: "Fast-draining cactus or succulent mix with 40% perlite/pumice",
    soilDescription: "Gritty porous media prevents water from sitting around sensitive rhizomes.",
    drainageTips: "Use an unglazed terracotta pot with drainage holes so moisture evaporates quickly.",
    petSafety: "Mildly toxic to cats and dogs if chewed due to saponins (may cause nausea or mild stomach upset).",
    toxicPrinciples: "Saponins",
    commonProblems: [
      {
        problem: "Mushy, yellow, leaning leaves at soil line",
        cause: "Overwatering and rhizome root rot in dense soggy soil",
        solution: "Unpot immediately, trim all soft black roots/leaves, let callous 48h, and repot in dry gritty mix.",
        severity: "high",
      },
      {
        problem: "Wrinkled, curled leaves on bone-dry mix",
        cause: "Severe prolonged underwatering",
        solution: "Soak the pot deeply until water drains out and let excess drip away.",
        severity: "low",
      },
    ],
  },
  "پتوس": {
    enSlug: "pothos",
    titleName: "Golden Pothos",
    origin: "French Polynesia (Moorea)",
    category: "Trailing & Beginner-Friendly",
    description:
      "Golden Pothos (Epipremnum aureum) is the ultimate fast-growing trailing vine for hanging baskets, shelves, and moss poles. Heart-shaped leaves clearly droop when thirsty and root effortlessly from stem cuttings in water.",
    difficulty: "Easy",
    growthRate: "Fast",
    tags: ["Low Light", "Beginner-Friendly", "Trailing", "Air Purifying", "Water Propagation"],
    lightLevel: "Medium to bright indirect light",
    lightDescription:
      "All-green varieties handle shady spots, while variegated neon and golden cultivars need bright indirect light to keep their marbled colors.",
    windowPlacement: "Bright east/north window or 2 meters from a south window",
    wateringSchedule: "Water when the top 3 cm (1–2 in) of soil feels dry",
    wateringDescription:
      "Check moisture by finger rather than a fixed calendar; drain saucers promptly after every soak.",
    temperatureRange: "18°C – 28°C (64°F – 82°F)",
    soilType: "Chunky peat, coco coir, and 30% perlite mix",
    soilDescription: "Holds light moisture while letting air circulate around fibrous roots.",
    drainageTips: "Train vines upward on a damp sphagnum moss pole to grow dramatically larger leaves.",
    petSafety: "Toxic to cats and dogs if ingested due to insoluble calcium oxalate crystals that irritate mouth tissue.",
    toxicPrinciples: "Calcium oxalate raphides",
    commonProblems: [
      {
        problem: "Yellowing lower leaves with soggy potting mix",
        cause: "Frequent watering before top soil dries or clogged drainage",
        solution: "Extend watering intervals and inspect roots for brown mushy decay.",
        severity: "high",
      },
      {
        problem: "Variegated golden leaves turning solid green",
        cause: "Insufficient light triggering extra chlorophyll production",
        solution: "Move pot closer to a brighter indirect window without harsh midday sun.",
        severity: "low",
      },
    ],
  },
  "زامیفولیا": {
    enSlug: "zz-plant",
    titleName: "ZZ Plant (Zamioculcas)",
    origin: "Eastern Africa (Kenya to South Africa)",
    category: "Low Light & Tough",
    description:
      "The ZZ Plant (Zamioculcas zamiifolia) pairs waxy, architectural leaflets with potato-like underground rhizomes that hold water for weeks—making it nearly indestructible in dim apartments and offices.",
    difficulty: "Easy",
    growthRate: "Slow",
    tags: ["Low Light", "Beginner-Friendly", "Drought Tolerant", "Office Plant"],
    lightLevel: "Low to medium indirect light",
    lightDescription:
      "Survives under fluorescent office light or north windows, though bright filtered light spurs fresh shoots faster.",
    windowPlacement: "Any indirect spot or hallway; shield from hot direct afternoon glass",
    wateringSchedule: "Water only after the entire rootball dries (every 14–21 days)",
    wateringDescription:
      "Treat ZZ plants almost like succulents in soil. In winter low light, watering once a month is often enough.",
    temperatureRange: "18°C – 26°C (64°F – 79°F)",
    soilType: "Very porous potting mix (50% perlite/pumice + coco/peat)",
    soilDescription: "Dense garden dirt traps water against fleshy rhizomes and causes rapid rot.",
    drainageTips: "Wipe waxy leaflets monthly with a damp cloth so photosynthesis stays efficient in shade.",
    petSafety: "Toxic to cats, dogs, and humans if chewed; contains irritating calcium oxalate crystals.",
    toxicPrinciples: "Calcium oxalate crystals",
    commonProblems: [
      {
        problem: "Soft yellowing stems collapsing at base",
        cause: "Rhizome rot caused by watering while deep soil was still damp",
        solution: "Remove pot, cut away rotten brown rhizomes, dry 24 hours, and repot in gritty dry mix.",
        severity: "high",
      },
      {
        problem: "No new shoots appearing for months",
        cause: "Normal underground rhizome expansion or very dim corner",
        solution: "Move slightly closer to indirect daylight; avoid extra water or excess fertilizer.",
        severity: "low",
      },
    ],
  },
  "برگ-انجیری": {
    enSlug: "monstera",
    titleName: "Monstera Deliciosa (Swiss Cheese Plant)",
    origin: "Tropical rainforests from Southern Mexico to Panama",
    category: "Tropical & Statement",
    description:
      "Monstera deliciosa is the icon of modern indoor jungles with massive glossy split leaves (fenestrations) and strong aerial roots designed to climb damp moss poles toward dappled rainforest light.",
    difficulty: "Moderate",
    growthRate: "Moderate",
    tags: ["Tropical", "Statement", "Moss Pole", "Humidity Loving"],
    lightLevel: "Bright indirect filtered light",
    lightDescription:
      "Needs generous bright indirect daylight to unlock mature leaf splits and holes; hot direct sun scorches foliage.",
    windowPlacement: "1–2 meters from a bright south or east window behind a sheer curtain",
    wateringSchedule: "Water when the top 3–5 cm (1.5–2 in) of mix is dry",
    wateringDescription:
      "Water thoroughly until draining, then empty the saucer. Reduce frequency noticeably during cooler winter months.",
    temperatureRange: "18°C – 27°C (64°F – 81°F)",
    soilType: "Chunky aroid mix (orchid bark, coarse perlite, coco coir, worm castings)",
    soilDescription: "Open chunky structure keeps both subterranean and aerial roots oxygenated.",
    drainageTips: "Anchor a damp moss pole at repotting time and guide aerial roots gently into the moss.",
    petSafety: "Toxic to dogs and cats if chewed due to insoluble calcium oxalate needles.",
    toxicPrinciples: "Calcium oxalate raphides",
    commonProblems: [
      {
        problem: "New leaves stay solid heart-shaped without splits",
        cause: "Insufficient light or young juvenile plant",
        solution: "Increase bright indirect light exposure and give stems vertical moss-pole support.",
        severity: "medium",
      },
      {
        problem: "Black/brown spots ringed by yellow halos",
        cause: "Fungal leaf spot from stagnant wet foliage or root stress",
        solution: "Stop misting leaves directly, improve room airflow, and check soil drainage.",
        severity: "high",
      },
    ],
  },
  "فیکوس": {
    enSlug: "ficus-elastica",
    titleName: "Rubber Plant (Ficus Elastica)",
    origin: "Northeast India & Southeast Asia",
    category: "Architectural & Indoor Tree",
    description:
      "Ficus elastica—spanning burgundy, black-leaved, and variegated cultivars—commands any bright living room with thick leathery leaves. It prefers consistent bright light and drying partly between drinks.",
    difficulty: "Moderate",
    growthRate: "Moderate",
    tags: ["Indoor Tree", "Statement", "Air Purifying"],
    lightLevel: "Bright indirect light",
    lightDescription:
      "Needs abundant indirect sun to preserve deep burgundy or variegated patterns; low light causes leggy stems and leaf drop.",
    windowPlacement: "Within 1–1.5 meters of a bright east or south window",
    wateringSchedule: "Let top 4–5 cm of soil dry between thorough waterings",
    wateringDescription: "Less thirsty than thin-leaved tropicals; flush lightly with clean room-temperature water.",
    temperatureRange: "18°C – 26°C (64°F – 79°F)",
    soilType: "Loamy indoor mix with 25–30% perlite and bark",
    soilDescription: "Balanced aeration prevents sour wet pockets in deep tree pots.",
    drainageTips: "Dust thick waxy leaves with a damp cloth every 2–3 weeks instead of chemical leaf shines.",
    petSafety: "Milky sap irritates skin and digestive tract if ingested by cats or dogs.",
    toxicPrinciples: "Ficin & latex sap",
    commonProblems: [
      {
        problem: "Lower leaves turning yellow and dropping rapidly",
        cause: "Wet cold soil, overwatering, or sudden cold AC/heater drafts",
        solution: "Wait for deeper soil dryness and keep away from air vents.",
        severity: "high",
      },
      {
        problem: "Dull pale new leaves & slow vertical growth",
        cause: "Too far from a bright window",
        solution: "Relocate closer to bright indirect light and rotate quarterly.",
        severity: "low",
      },
    ],
  },
  "آگلونما": {
    enSlug: "aglaonema",
    titleName: "Chinese Evergreen (Aglaonema)",
    origin: "Tropical & subtropical Asia",
    category: "Low Light & Variegated",
    description:
      "Aglaonema combines silver, pink, red, and dark emerald speckled foliage with calm adaptability. Green varieties thrive in office shade while pink/silver varieties shine near bright filtered windows.",
    difficulty: "Easy",
    growthRate: "Slow",
    tags: ["Low Light", "Beginner-Friendly", "Air Purifying"],
    lightLevel: "Low to medium indirect light",
    lightDescription:
      "Dark green varieties excel in lower light; red and pink Aglaonema retain color best in medium bright indirect light.",
    windowPlacement: "East window or 2–3 meters from a bright south/west window",
    wateringSchedule: "Water when top 3 cm (1 in) of mix dries",
    wateringDescription: "Roots rot fast in cold soggy winter pots; always use lukewarm low-salt water.",
    temperatureRange: "18°C – 26°C (64°F – 79°F)",
    soilType: "Well-draining peat, coco coir, and 30% perlite",
    soilDescription: "Slightly snug rootballs promote steadier foliage growth than oversized pots.",
    drainageTips: "Never let pots sit in stagnant water dishes.",
    petSafety: "Toxic to cats and dogs if ingested due to calcium oxalate crystals.",
    toxicPrinciples: "Calcium oxalate raphides",
    commonProblems: [
      {
        problem: "Soft yellowing lower leaves & mushy petioles",
        cause: "Overwatering or cold room temperatures under 14°C",
        solution: "Move to warmer room and pause watering until upper third dries.",
        severity: "high",
      },
      {
        problem: "Crispy brown leaf tips",
        cause: "Tap chlorine/fluoride or dry heated winter air",
        solution: "Use filtered or rested water and keep away from radiator heat.",
        severity: "low",
      },
    ],
  },
  "یوکا": {
    enSlug: "yucca",
    titleName: "Spineless Yucca (Yucca Elephantipes)",
    origin: "Semi-arid Mexico & Central America",
    category: "Sun-Loving & Drought-Hardy",
    description:
      "With thick woody canes and stiff sword-shaped foliage, Yucca stores water inside its trunk and loves sunny windowsills where most tropical houseplants would scorch.",
    difficulty: "Easy",
    growthRate: "Slow",
    tags: ["Bright Light", "Beginner-Friendly", "Drought Tolerant"],
    lightLevel: "Bright direct to intense indirect light",
    lightDescription: "Requires 4+ hours of strong sun or very bright window light to keep blades stiff and upright.",
    windowPlacement: "Directly beside a sunny south or west window",
    wateringSchedule: "Let upper 50–75% of pot dry out between drinks",
    wateringDescription: "Water deeply once very dry; water far less in winter dormancy.",
    temperatureRange: "15°C – 30°C (59°F – 86°F)",
    soilType: "Gritty cactus/palm blend with pumice and sharp sand",
    soilDescription: "Fast drainage protects woody canes from base rot.",
    drainageTips: "Heavy terracotta pots balance top-heavy canes while letting soil breathe.",
    petSafety: "Saponins in leaves and bark are toxic to dogs, cats, and grazing animals.",
    toxicPrinciples: "Steroidal saponins",
    commonProblems: [
      {
        problem: "Soft, spongy trunk base",
        cause: "Advanced cane rot from chronic overwatering",
        solution: "Cut healthy green top rosettes above the rot, callous, and re-root in dry perlite.",
        severity: "high",
      },
      {
        problem: "Narrow, floppy pale leaves",
        cause: "Insufficient indoor sunlight",
        solution: "Shift pot directly in front of the brightest south window.",
        severity: "medium",
      },
    ],
  },
  "دیفن-باخیا": {
    enSlug: "dieffenbachia",
    titleName: "Dieffenbachia (Dumb Cane)",
    origin: "Tropical Americas (Mexico to Brazil)",
    category: "Broad-Leaved & Architectural",
    description:
      "Dieffenbachia features bold marbled cream-and-green broad leaves atop thick canes. Easy to grow in filtered light, though its sap demands placement out of reach of pets and small children.",
    difficulty: "Moderate",
    growthRate: "Moderate",
    tags: ["Broad Foliage", "Indirect Light"],
    lightLevel: "Medium to bright indirect light",
    lightDescription: "Even filtered light keeps cream leaf patterns crisp without scorching thin foliage.",
    windowPlacement: "East window or 1.5 meters from a bright curtain-filtered window",
    wateringSchedule: "Water when top 3–4 cm of soil dries",
    wateringDescription: "Thick fleshy canes store moisture, so never water into perpetually wet soil.",
    temperatureRange: "18°C – 25°C (64°F – 77°F)",
    soilType: "Airy peat, coco coir, and perlite mix",
    soilDescription: "Avoid compact clay mixes that rot fleshy roots.",
    drainageTips: "Wear gloves when pruning or propagating cane cuttings to protect skin from sap.",
    petSafety: "Strictly toxic to cats, dogs, and children; sap causes severe oral swelling if chewed.",
    toxicPrinciples: "Calcium oxalate needles & proteolytic enzymes",
    commonProblems: [
      {
        problem: "Soft stem or yellow lower leaves",
        cause: "Overwatering and chilling drafts below 13°C",
        solution: "Reduce watering and move away from cold winter window glass.",
        severity: "high",
      },
      {
        problem: "Inward curling upper leaves",
        cause: "Extreme heat, drought, or spider mites",
        solution: "Inspect leaf undersides and adjust watering moisture.",
        severity: "medium",
      },
    ],
  },
  "شفلرا": {
    enSlug: "schefflera",
    titleName: "Umbrella Plant (Schefflera)",
    origin: "Taiwan & Hainan",
    category: "Shrub & Beginner-Friendly",
    description:
      "Dwarf Umbrella Tree (Schefflera arboricola) produces lively palmate leaflets radiating like tiny umbrellas. Easily pruned in spring to grow into a compact bushy indoor tree.",
    difficulty: "Easy",
    growthRate: "Moderate",
    tags: ["Indoor Tree", "Beginner-Friendly", "Pruning Friendly"],
    lightLevel: "Medium to bright indirect light",
    lightDescription: "Variegated gold-and-green types require brighter filtered light than solid green cultivars.",
    windowPlacement: "Near a bright east, west, or filtered south window",
    wateringSchedule: "Allow top 3 cm (1 in) of mix to dry",
    wateringDescription: "Water thoroughly and wait until upper roots breathe again.",
    temperatureRange: "16°C – 25°C (61°F – 77°F)",
    soilType: "Standard aerated potting mix with 30% perlite",
    soilDescription: "Good drainage prevents blackening leaflets and soggy stems.",
    drainageTips: "Pinch stem tips in spring to encourage branching.",
    petSafety: "Contains calcium oxalate crystals that irritate pets if chewed.",
    toxicPrinciples: "Calcium oxalate",
    commonProblems: [
      {
        problem: "Healthy green leaflets dropping suddenly",
        cause: "Cold shock, location change, or waterlogged roots",
        solution: "Stabilize placement and warm water temperature.",
        severity: "medium",
      },
      {
        problem: "Sticky honeydew residue on leaves",
        cause: "Scale insects or mealybugs on stems",
        solution: "Wipe with alcohol swabs and treat with potassium insecticidal soap.",
        severity: "medium",
      },
    ],
  },
  "کالانکوئه": {
    enSlug: "kalanchoe",
    titleName: "Kalanchoe (Flaming Katy)",
    origin: "Madagascar",
    category: "Flowering Succulent",
    description:
      "Kalanchoe blossfeldiana delivers long-lasting clusters of vibrant red, pink, yellow, or white blooms atop glossy succulent leaves—thriving on sunny windowsills with infrequent watering.",
    difficulty: "Easy",
    growthRate: "Moderate",
    tags: ["Flowering", "Succulent", "Bright Light", "Drought Tolerant"],
    lightLevel: "Bright light with direct morning sun",
    lightDescription: "Needs strong daylight to keep compact stems and trigger repeat flower buds.",
    windowPlacement: "Brightest south or east windowsill",
    wateringSchedule: "Dry out thoroughly between drinks (every 8–12 days)",
    wateringDescription: "Avoid wetting the dense leaf crown; water the soil rim cleanly.",
    temperatureRange: "16°C – 24°C (61°F – 75°F)",
    soilType: "Cactus/succulent mix rich in pumice and perlite",
    soilDescription: "Zero standing moisture around woody-succulent roots.",
    drainageTips: "To re-bloom indoors, provide 14 hours of darkness nightly for 6 weeks in autumn.",
    petSafety: "Toxic to dogs and cats due to bufadienolide cardiac glycosides.",
    toxicPrinciples: "Bufadienolides",
    commonProblems: [
      {
        problem: "Lush leaves but no second bloom cycle",
        cause: "Short-day photoperiod requirement not met indoors",
        solution: "Cover or place in a dark room for 14 hours each night for 6 weeks.",
        severity: "low",
      },
      {
        problem: "Mushy blackened basal stem",
        cause: "Crown rot from watering overhead or wet mix",
        solution: "Take healthy upper stem cuttings and root in dry sandy soil.",
        severity: "high",
      },
    ],
  },
  "قاشقی": {
    enSlug: "peperomia",
    titleName: "Peperomia (Baby Rubber Plant)",
    origin: "Tropical Americas",
    category: "Pet-Safe & Compact",
    description:
      "Peperomia obtusifolia / magnoliifolia packs semi-succulent rounded leaves into a desk-sized, pet-friendly package ideal for apartments, bookshelves, and novice plant keepers.",
    difficulty: "Easy",
    growthRate: "Slow",
    tags: ["Pet-Safe", "Beginner-Friendly", "Compact", "Desk Plant"],
    lightLevel: "Medium indirect light",
    lightDescription: "Handles average room brightness well; variegated rims love bright indirect windows.",
    windowPlacement: "East window or 1.5 m from a bright shaded window",
    wateringSchedule: "Water when two-thirds of the pot dries out",
    wateringDescription: "Semi-succulent leaves retain water well; let shallow fibrous roots dry slightly.",
    temperatureRange: "18°C – 25°C (64°F – 77°F)",
    soilType: "Airy mix with 40% perlite and coco/peat",
    soilDescription: "Shallow pots prevent excess stagnant mix below tiny roots.",
    drainageTips: "Peperomia bends slightly when thirsty ('taco test'); rigid thick leaves need no water yet.",
    petSafety: "Non-toxic and pet-friendly for cats and dogs.",
    commonProblems: [
      {
        problem: "Black slimy base stems & dropping succulent leaves",
        cause: "Pythium root rot from frequent watering",
        solution: "Propagate healthy leaf/stem cuttings in gritty mix and scale down pot size.",
        severity: "high",
      },
      {
        problem: "Faded variegation",
        cause: "Too dark",
        solution: "Move closer to filtered daylight.",
        severity: "low",
      },
    ],
  },
  "اسپاتی-فیلوم": {
    enSlug: "peace-lily",
    titleName: "Peace Lily (Spathiphyllum)",
    origin: "Tropical rainforests of Central & South America",
    category: "Flowering & Air-Purifying",
    description:
      "Peace Lily is famous for elegant white spathes, glossy foliage, and dramatic wilting signals the moment soil turns dry—making it a communicative favorite for medium-light homes.",
    difficulty: "Easy",
    growthRate: "Moderate",
    tags: ["Flowering", "Air Purifying", "Humidity Loving", "Low Light"],
    lightLevel: "Low to medium indirect light",
    lightDescription: "Survives dimmer corners, though bright indirect light produces far more white spathe blooms.",
    windowPlacement: "1–2 meters from an east or shaded south window",
    wateringSchedule: "Keep evenly lightly moist (water when top 2 cm dries)",
    wateringDescription: "Use rested/filtered water to prevent black tips from chlorine and fluoride sensitivity.",
    temperatureRange: "18°C – 26°C (64°F – 79°F)",
    soilType: "Moisture-retentive yet breathable peat, coir, and 25% perlite",
    soilDescription: "Never allow constant soggy saucers, which mimic thirst-droop through root rot.",
    drainageTips: "Snip spent green or brown flower stalks cleanly at the base.",
    petSafety: "Toxic if chewed by cats or dogs due to calcium oxalate crystals.",
    toxicPrinciples: "Calcium oxalate raphides",
    commonProblems: [
      {
        problem: "Brown/black crispy tips on leaves",
        cause: "Tap water chlorine/fluoride salts or bone-dry winter air",
        solution: "Switch to filtered/rain water and add a pebble humidity tray.",
        severity: "low",
      },
      {
        problem: "Drooping leaves even on wet soil",
        cause: "Root suffocation and fungal rot",
        solution: "Remove from pot, trim dark soft roots, and repot in airy soil.",
        severity: "high",
      },
    ],
  },
  "فیکوس-لیراتا": {
    enSlug: "fiddle-leaf-fig",
    titleName: "Fiddle Leaf Fig (Ficus Lyrata)",
    origin: "West African rainforests",
    category: "Statement Indoor Tree",
    description:
      "Ficus lyrata is the celebrated living sculpture of bright interiors with dramatic violin-shaped leaves. Rewarding once given bright filtered sun, steady moisture, and zero cold drafts.",
    difficulty: "Expert",
    growthRate: "Moderate",
    tags: ["Indoor Tree", "Statement", "Bright Light", "Humidity Loving"],
    lightLevel: "Very bright indirect light",
    lightDescription: "Large photosynthetic leaves drop fast in dark rooms; place directly beside bright filtered glass.",
    windowPlacement: "Brightest south or east window behind a sheer curtain; rotate 90° monthly",
    wateringSchedule: "Wait until top 5–6 cm (2–3 in) dries completely",
    wateringDescription: "Maintain steady moisture swings; wild dry-flood cycles trigger brown edema or fungal spots.",
    temperatureRange: "18°C – 26°C (64°F – 79°F)",
    soilType: "Chunky aerated mix (bark, perlite, coco coir)",
    soilDescription: "Fast drainage prevents devastating fungal root rot.",
    drainageTips: "Keep 50–60% room humidity and avoid moving the tree around.",
    petSafety: "Latex sap is irritating and toxic if chewed by pets.",
    toxicPrinciples: "Ficin & latex sap",
    commonProblems: [
      {
        problem: "Dark brown/black irregular patches spreading across leaves",
        cause: "Fungal root rot from stagnant wet deep soil",
        solution: "Inspect roots, cut mushy decay, and move to fast-draining bark/perlite mix.",
        severity: "high",
      },
      {
        problem: "Tiny rusty red specks on brand-new leaves",
        cause: "Cellular edema from inconsistent watering surges",
        solution: "Water consistently on moisture feel; spots usually fade as leaves mature.",
        severity: "low",
      },
    ],
  },
  "گندمی": {
    enSlug: "spider-plant",
    titleName: "Spider Plant (Chlorophytum)",
    origin: "Southern & Tropical Africa",
    category: "Pet-Safe & Trailing",
    description:
      "Chlorophytum comosum cascades graceful striped ribbon leaves and hangs miniature baby 'spiderettes' ready to pot up—making it one of the safest, fastest-multiplying houseplants.",
    difficulty: "Easy",
    growthRate: "Fast",
    tags: ["Pet-Safe", "Beginner-Friendly", "Trailing", "Air Purifying"],
    lightLevel: "Medium to bright indirect light",
    lightDescription: "Bright indirect sun intensifies white stripes and spurs arching baby runners.",
    windowPlacement: "East or south-facing hanging hook with filtered daylight",
    wateringSchedule: "Water when top 2–3 cm of soil feels dry",
    wateringDescription: "Use filtered/rain water when possible—spider plants tip-burn quickly from tap fluoride.",
    temperatureRange: "15°C – 26°C (59°F – 79°F)",
    soilType: "Well-draining potting mix with perlite",
    soilDescription: "Fleshy tuberous roots handle tight pots well; repot only when tubers bulge out.",
    drainageTips: "Snip healthy spiderettes with nubs and sit them gently on moist soil or water.",
    petSafety: "Non-toxic and completely safe for cats and dogs.",
    commonProblems: [
      {
        problem: "Burnt brown leaf tips",
        cause: "Fluoride/chlorine in tap water or excess fertilizer salts",
        solution: "Switch to filtered/distilled water and leach excess salts periodically.",
        severity: "low",
      },
      {
        problem: "Pale washed-out leaves without baby runners",
        cause: "Low light or depleted pot nutrients",
        solution: "Move to brighter indirect light.",
        severity: "low",
      },
    ],
  },
  "برگ-عبایی": {
    enSlug: "cast-iron-plant",
    titleName: "Cast Iron Plant (Aspidistra)",
    origin: "Japan & Taiwan forest floors",
    category: "Pet-Safe & Low Light Champion",
    description:
      "True to its name, Aspidistra elatior shrugs off deep shade, missed waterings, dust, and temperature dips—plus it is completely non-toxic for homes with curious pets.",
    difficulty: "Easy",
    growthRate: "Slow",
    tags: ["Pet-Safe", "Low Light", "Beginner-Friendly", "Drought Tolerant"],
    lightLevel: "Low light to shade",
    lightDescription: "Excels in hallways and north windows; direct sunlight scorches foliage.",
    windowPlacement: "North-facing window or shaded interior rooms",
    wateringSchedule: "Allow half the pot to dry out before soaking",
    wateringDescription: "Slow growers use very little water; water sparingly during cold months.",
    temperatureRange: "10°C – 25°C (50°F – 77°F)",
    soilType: "Loamy indoor potting mix with extra perlite",
    soilDescription: "Avoid heavy fertilizers; Cast Iron Plants dislike salt buildup.",
    drainageTips: "Rarely needs repotting and prefers minimal feeding.",
    petSafety: "Non-toxic and pet-safe for cats, dogs, and kids.",
    commonProblems: [
      {
        problem: "Splits or browning edges along broad leaves",
        cause: "Over-fertilizing with chemical salts",
        solution: "Flush pot soil with clean water and skip fertilizing.",
        severity: "low",
      },
      {
        problem: "Bleached tan patches on foliage",
        cause: "Direct sun exposure",
        solution: "Move away from harsh sunlight into indirect shade.",
        severity: "low",
      },
    ],
  },
  "بنجامین": {
    enSlug: "weeping-fig",
    titleName: "Weeping Fig (Ficus Benjamina)",
    origin: "India, Southeast Asia & Australia",
    category: "Indoor Tree & Architectural",
    description:
      "Weeping Fig (Ficus benjamina) brings graceful cascading branches and lush small leaves indoors. Known for wanting a stable bright spot—leave it undisturbed once settled and it thrives for decades.",
    difficulty: "Moderate",
    growthRate: "Moderate",
    tags: ["Indoor Tree", "Bright Light", "Decorative"],
    lightLevel: "Bright indirect light",
    lightDescription: "Variegated cultivars need strong filtered sun; darkness triggers interior leaf drop.",
    windowPlacement: "Fixed spot within 1–1.5 m of a bright curtain-filtered window",
    wateringSchedule: "Water when top 2–3 cm dries with room-temperature water",
    wateringDescription: "Keep evenly moderate; avoid freezing tap water or drying completely out.",
    temperatureRange: "18°C – 25°C (64°F – 77°F)",
    soilType: "Rich well-draining indoor mix with perlite and bark",
    soilDescription: "Maintains steady aeration without stagnant water.",
    drainageTips: "Avoid rotating drastically or moving rooms frequently; drop triggers recover once settled.",
    petSafety: "Toxic/irritating milky sap for dogs and cats if chewed.",
    toxicPrinciples: "Latex sap & proteolytic ficin",
    commonProblems: [
      {
        problem: "Sudden green leaf drop after buying or moving",
        cause: "Acclimation stress, drafts, or light shift",
        solution: "Leave it in one bright draft-free spot; fresh shoots sprout within 2–3 weeks.",
        severity: "medium",
      },
      {
        problem: "White cottony spots under twigs",
        cause: "Mealybugs or spider mites",
        solution: "Swab pests with rubbing alcohol and raise surrounding humidity.",
        severity: "medium",
      },
    ],
  },
  "سینگونیوم": {
    enSlug: "syngonium",
    titleName: "Arrowhead Plant (Syngonium)",
    origin: "Central & South American rainforests",
    category: "Trailing & Beginner-Friendly",
    description:
      "Syngonium podophyllum displays lush arrow-shaped leaves in green, snowy white, and blush pink shades—growing happily as either a cascading basket or a climbing moss-pole vine.",
    difficulty: "Easy",
    growthRate: "Fast",
    tags: ["Trailing", "Beginner-Friendly", "Humidity Loving", "Low Light"],
    lightLevel: "Medium to bright indirect light",
    lightDescription: "Green varieties endure lower light; neon-pink and variegated cultivars shine in brighter spots.",
    windowPlacement: "East window or filtered south/west light",
    wateringSchedule: "Water when top 2 cm of potting mix dries",
    wateringDescription: "Appreciates regular moisture without turning swampy.",
    temperatureRange: "18°C – 26°C (64°F – 79°F)",
    soilType: "Coir, peat, and 30% perlite blend",
    soilDescription: "Light airy texture supports brisk root growth.",
    drainageTips: "Prune leggy vines above nodes and root cuttings quickly in jars of water.",
    petSafety: "Contains calcium oxalate crystals; keep away from pets.",
    toxicPrinciples: "Calcium oxalate raphides",
    commonProblems: [
      {
        problem: "Pink or white variegation fading out",
        cause: "Too dim",
        solution: "Increase indirect window brightness.",
        severity: "low",
      },
      {
        problem: "Crispy leaf rims",
        cause: "Dry apartment air",
        solution: "Set pot over a wet pebble tray.",
        severity: "medium",
      },
    ],
  },
  "کالاتیا": {
    enSlug: "calathea",
    titleName: "Calathea (Prayer Plant)",
    origin: "Brazilian rainforests",
    category: "Pet-Safe & Patterned Foliage",
    description:
      "Calathea (Goeppertia) turns every room into a living gallery with feathered emerald-and-purple leaves that fold upward every dusk—prized for being 100% pet-safe.",
    difficulty: "Moderate",
    growthRate: "Moderate",
    tags: ["Pet-Safe", "Humidity Loving", "Low Light", "Variegated Foliage"],
    lightLevel: "Medium filtered indirect light",
    lightDescription: "Harsh sunlight bleaches delicate feather markings; gentle medium shade preserves contrast.",
    windowPlacement: "East window or 2 m back from south/west glass",
    wateringSchedule: "Keep gently moist with filtered or distilled water",
    wateringDescription: "Never let soil turn bone-dry, and avoid hard tap water rich in fluoride and chlorine.",
    temperatureRange: "18°C – 25°C (64°F – 77°F)",
    soilType: "Coco coir, peat moss, perlite, and fine bark",
    soilDescription: "Slightly acidic fluffy mix holds even moisture.",
    drainageTips: "Aim for 55–65% humidity using a cool-mist humidifier or pebble humidity island.",
    petSafety: "Completely non-toxic and pet-safe for cats and dogs.",
    commonProblems: [
      {
        problem: "Inward curling leaves & brown edges",
        cause: "Low humidity, thirst, or tap water mineral sensitivity",
        solution: "Use filtered/rain water and place near a humidifier.",
        severity: "medium",
      },
      {
        problem: "Dusty fine webbing underneath leaves",
        cause: "Spider mites thriving in dry rooms",
        solution: "Rinse undersides with lukewarm water and treat with neem or potassium soap.",
        severity: "high",
      },
    ],
  },
  "کروتون": {
    enSlug: "croton",
    titleName: "Garden Croton (Codiaeum)",
    origin: "Indonesia, Malaysia & Pacific Islands",
    category: "Sun-Loving & Colorful Foliage",
    description:
      "Garden Croton erupts in fiery red, orange, gold, and emerald leathery foliage. Placed in a warm, bright sunny window without cold drafts, its vivid autumn tones hold year-round.",
    difficulty: "Moderate",
    growthRate: "Moderate",
    tags: ["Colorful Foliage", "Bright Light", "Statement"],
    lightLevel: "Very bright light with gentle morning sun",
    lightDescription: "Low light strips away reds and yellows, leaving new leaves plain green.",
    windowPlacement: "Brightest south or west window",
    wateringSchedule: "Water when top 2–3 cm dries slightly",
    wateringDescription: "Prefers consistent moderate warmth and humidity; dry droughts drop lower leaves.",
    temperatureRange: "19°C – 27°C (66°F – 81°F)",
    soilType: "Nutrient-rich indoor mix with generous perlite",
    soilDescription: "Needs good drainage alongside steady moisture retention.",
    drainageTips: "Keep away from cold drafty doors and wipe dust from glossy leaves.",
    petSafety: "Toxic diterpene latex sap; keep out of reach of pets and children.",
    toxicPrinciples: "Diterpene esters & latex sap",
    commonProblems: [
      {
        problem: "Leaf drop right after bringing home",
        cause: "Transplant/move shock or cold air",
        solution: "Stabilize warmth, humidity, and bright location.",
        severity: "medium",
      },
      {
        problem: "Colors fading to solid green",
        cause: "Insufficient sunlight",
        solution: "Move closer to direct morning sunlight.",
        severity: "low",
      },
    ],
  },
  "ارکیده": {
    enSlug: "orchid",
    titleName: "Moth Orchid (Phalaenopsis)",
    origin: "Tropical Southeast Asia",
    category: "Pet-Safe & Flowering",
    description:
      "Moth Orchids (Phalaenopsis) grace bright interiors with butterfly blooms lasting 2–4 months at a time. As epiphytes, they grow in airy pine bark and clear pots rather than potting dirt.",
    difficulty: "Moderate",
    growthRate: "Slow",
    tags: ["Pet-Safe", "Flowering", "Epiphyte", "Bright Indirect Light"],
    lightLevel: "Bright indirect light (never scorching noon sun)",
    lightDescription: "Gentle east sun gives bright glossy leaves and triggers flower spikes reliably.",
    windowPlacement: "East window or shaded bright south windowsill",
    wateringSchedule: "Soak pot 10–15 minutes once visible roots turn silvery",
    wateringDescription: "Never allow water to pool inside the central leaf crown; drain bark pot completely.",
    temperatureRange: "18°C – 26°C (64°F – 79°F)",
    soilType: "Coarse orchid pine bark, sphagnum moss, charcoal, and clay pebbles",
    soilDescription: "Never pot Phalaenopsis in ordinary soil or dense potting dirt.",
    drainageTips: "Use clear slotted orchid pots so light reaches photosynthetic roots and moisture is visible.",
    petSafety: "Non-toxic and safe for cats and dogs.",
    commonProblems: [
      {
        problem: "Wrinkled leathery leaves",
        cause: "Either dehydration or rotted dead roots failing to uptake water",
        solution: "Inspect roots; trim mushy brown parts and repot in fresh dry pine bark.",
        severity: "high",
      },
      {
        problem: "Unopened flower buds turning yellow and falling",
        cause: "Sudden drafts, cold shock, or ethylene gas from nearby fruit bowls",
        solution: "Keep away from vents and ripening apples/bananas.",
        severity: "medium",
      },
    ],
  },
  "آلوئه-ورا": {
    enSlug: "aloe-vera",
    titleName: "Aloe Vera",
    origin: "Arabian Peninsula",
    category: "Succulent & Medicinal",
    description:
      "Aloe vera forms architectural rosettes of fleshy gel-filled blades suited to sunny windowsills, sandy cactus mix, and hands-off watering every few weeks.",
    difficulty: "Easy",
    growthRate: "Moderate",
    tags: ["Succulent", "Bright Light", "Beginner-Friendly", "Drought Tolerant"],
    lightLevel: "Bright direct to intense sun",
    lightDescription: "Needs 4–6 hours of bright sun daily to prevent tall floppy stretched leaves.",
    windowPlacement: "Brightest south or west window",
    wateringSchedule: "Water deeply only after entire pot completely dries (12–18 days)",
    wateringDescription: "Overwatering turns lower flesh translucent brown and slimy fast.",
    temperatureRange: "15°C – 29°C (59°F – 84°F)",
    soilType: "Gritty cactus soil (sharp sand, pumice, perlite + 25% coco)",
    soilDescription: "Excess water must exit bottom drainage immediately.",
    drainageTips: "Shallow unglazed terracotta prevents soggy base rot.",
    petSafety: "Outer yellow latex (aloin) under leaf skin is toxic to dogs and cats.",
    toxicPrinciples: "Aloin & anthraquinone glycosides",
    commonProblems: [
      {
        problem: "Mushy brown/jelly lower blades",
        cause: "Too frequent watering or water-retaining soil",
        solution: "Stop watering, remove decayed flesh, and repot in gritty dry sand/perlite.",
        severity: "high",
      },
      {
        problem: "Blades turning reddish-brown in summer",
        cause: "Temporary sun/heat stress pigment",
        solution: "Pull 30 cm back from scorching window glass.",
        severity: "low",
      },
    ],
  },
  "نخل-مرداب": {
    enSlug: "umbrella-palm",
    titleName: "Umbrella Palm (Cyperus)",
    origin: "Madagascar wetlands",
    category: "Pet-Safe & Moisture-Loving",
    description:
      "Cyperus alternifolius—true bog royalty—loves standing in water dishes where ordinary houseplants would rot, throwing lush radial leaf umbrellas that are completely pet-safe.",
    difficulty: "Easy",
    growthRate: "Fast",
    tags: ["Pet-Safe", "Moisture Loving", "Beginner-Friendly", "Air Purifying"],
    lightLevel: "Bright indirect light to partial sun",
    lightDescription: "Thick green whorls form fastest in bright daylight, though partial shade is tolerated.",
    windowPlacement: "Bright east or south window",
    wateringSchedule: "Keep constantly moist (may stand in shallow water saucer)",
    wateringDescription: "One of the rare plants where soil must never dry out completely.",
    temperatureRange: "16°C – 28°C (61°F – 82°F)",
    soilType: "Loamy mix or semi-hydroponic LECA clay pebbles",
    soilDescription: "Refresh standing tray water every few weeks to keep fresh.",
    drainageTips: "Invert a trimmed umbrella head upside-down in water to root brand-new plants.",
    petSafety: "Non-toxic and safe for cats and dogs.",
    commonProblems: [
      {
        problem: "Crispy yellow umbrella tips",
        cause: "Soil dried out even briefly",
        solution: "Trim dead canes at base and keep reservoir saucer filled.",
        severity: "high",
      },
      {
        problem: "Weak drooping slender stalks",
        cause: "Low light",
        solution: "Relocate closer to bright daylight.",
        severity: "low",
      },
    ],
  },
  "بنسای": {
    enSlug: "ginseng-bonsai",
    titleName: "Ficus Ginseng Bonsai",
    origin: "South China & Southeast Asia",
    category: "Indoor Bonsai Tree",
    description:
      "Ficus microcarpa 'Ginseng' pairs thick sculptural aerial roots with compact glossy canopies—making it the best resilient indoor bonsai tree for bright desks and tables.",
    difficulty: "Moderate",
    growthRate: "Slow",
    tags: ["Indoor Tree", "Desk Plant", "Pruning Friendly"],
    lightLevel: "Bright indirect light with morning sun",
    lightDescription: "Low light thins interior twigs; bright window exposure preserves dense pads.",
    windowPlacement: "Bright table within 1 m of a south or east window",
    wateringSchedule: "Water evenly whenever shallow tray top 1 cm feels dry",
    wateringDescription: "Shallow bonsai trays dry rapidly; never let roots bake dry.",
    temperatureRange: "18°C – 26°C (64°F – 79°F)",
    soilType: "Granular bonsai blend (akadama/pumice, pine bark, perlite)",
    soilDescription: "Free draining particles supply plenty of root oxygen inside shallow trays.",
    drainageTips: "Prune shoots back to 2 leaf pairs once 6 new pairs emerge in summer.",
    petSafety: "Milky Ficus sap causes mild mouth/stomach irritation in pets.",
    toxicPrinciples: "Ficus latex sap",
    commonProblems: [
      {
        problem: "Sudden green leaf drop",
        cause: "Moving rooms, cold draft, or dry spell",
        solution: "Fix in one bright humid spot and water cleanly on feel.",
        severity: "medium",
      },
      {
        problem: "Crisp twigs in shallow pot",
        cause: "Missed watering in warm air",
        solution: "Submerge tray 10 minutes in room-temp water to rehydrate completely.",
        severity: "high",
      },
    ],
  },
  "حسن-یوسف": {
    enSlug: "coleus",
    titleName: "Coleus (Painted Nettle)",
    origin: "Southeast Asia",
    category: "Colorful Foliage & Fast-Growing",
    description:
      "Coleus (Coleus scutellarioides) paints sunlit rooms in velvety crimson, magenta, lime, and copper edges—growing lightning-fast and propagating in water in under 10 days.",
    difficulty: "Easy",
    growthRate: "Fast",
    tags: ["Colorful Foliage", "Bright Light", "Beginner-Friendly", "Water Propagation"],
    lightLevel: "Bright indirect light with gentle morning sun",
    lightDescription: "Strong brightness makes crimson and lime contrasts explode; shade turns leaves dull.",
    windowPlacement: "Bright south or east windowsill",
    wateringSchedule: "Keep evenly moist; water when top 2 cm dries",
    wateringDescription: "Leaves wilt dramatically when dry and perk right back up after watering.",
    temperatureRange: "18°C – 26°C (64°F – 79°F)",
    soilType: "Rich coco coir, compost, and 25% perlite",
    soilDescription: "Supports rapid branching and thirsty roots.",
    drainageTips: "Pinch off small blue flower spikes regularly to force bushy dense colorful leaves.",
    petSafety: "Volatile oils can irritate cats and dogs if chewed.",
    toxicPrinciples: "Essential diterpene oils",
    commonProblems: [
      {
        problem: "Tall leggy stems with bare bottoms",
        cause: "Lack of pinching or weak light",
        solution: "Take fresh stem tips, root in water, and place in bright sunlight.",
        severity: "low",
      },
      {
        problem: "Dark soft stem base",
        cause: "Fungal rot in wet poorly drained soil",
        solution: "Root healthy upper cuttings before decay spreads.",
        severity: "high",
      },
    ],
  },
  "آنتوریوم": {
    enSlug: "anthurium",
    titleName: "Anthurium (Flamingo Flower)",
    origin: "Colombia & Ecuador",
    category: "Flowering & Tropical",
    description:
      "Anthurium andraeanum produces glossy heart-shaped crimson, pink, or snowy spathes for months on end when grown in airy bark-rich aroid soil and bright filtered light.",
    difficulty: "Moderate",
    growthRate: "Moderate",
    tags: ["Flowering", "Tropical", "Humidity Loving", "Air Purifying"],
    lightLevel: "Bright indirect filtered light",
    lightDescription: "Strong filtered light fuels year-round blooms; harsh midday sun bleaches leaves.",
    windowPlacement: "1 meter from a curtain-filtered south or east window",
    wateringSchedule: "Water when top 2–3 cm of chunky mix dries",
    wateringDescription: "Never allow compacted wet dirt around fleshy orchid-like roots.",
    temperatureRange: "19°C – 26°C (66°F – 79°F)",
    soilType: "Chunky aroid bark, coco chips, coarse perlite, and peat",
    soilDescription: "Thick roots require high air gaps between particles.",
    drainageTips: "Feed half-strength bloom fertilizer monthly in spring/summer.",
    petSafety: "Toxic calcium oxalate crystals in leaves and spathes; keep away from pets.",
    toxicPrinciples: "Insoluble calcium oxalate crystals",
    commonProblems: [
      {
        problem: "Red spathes turning green or stopping blooms",
        cause: "Low light or high-nitrogen foliage fertilizer",
        solution: "Brighten indirect placement and use balanced/phosphorus feed.",
        severity: "low",
      },
      {
        problem: "Root/crown rot with yellowing lower foliage",
        cause: "Dense heavy soil without orchid bark",
        solution: "Repot into chunky well-aerated bark + perlite mix.",
        severity: "high",
      },
    ],
  },
}

export function getAllEnglishWikiPlants(): EnglishWikiPlant[] {
  return getAllWikiPlants()
    .map((plant) => {
      const trans = ENGLISH_WIKI_TRANSLATIONS[plant.slug]
      if (!trans) return null
      return {
        ...plant,
        enSlug: trans.enSlug,
        en: {
          faSlug: plant.slug,
          ...trans,
        },
      }
    })
    .filter((item): item is EnglishWikiPlant => item !== null)
}

export function getEnglishWikiPlantBySlug(slug: string): EnglishWikiPlant | undefined {
  if (!slug || typeof slug !== "string" || !slug.trim()) return undefined
  const clean = decodeURIComponent(slug).trim().toLowerCase()
  return getAllEnglishWikiPlants().find(
    (item) =>
      item.enSlug.toLowerCase() === clean ||
      item.slug.toLowerCase() === clean ||
      item.alternateSlugs?.some((alt) => alt.toLowerCase() === clean)
  )
}

export function getEnglishWikiSlugForPersianSlug(faSlug: string): string | undefined {
  return ENGLISH_WIKI_TRANSLATIONS[faSlug]?.enSlug
}
