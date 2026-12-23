// The Tier-1 pages (homepage + 6 service pages).
// Drives: homepage services grid, related-services blocks, [service].astro, sitemap.
// Mirror the 10 GBP services for entity parity — 6 built now; extend to 10 when
// the remaining 4 service names are supplied (see brief / README).

export type ServiceGroup = "removal" | "care";

export interface Service {
  slug: string; // URL path (no leading slash beyond root); "" = homepage
  navLabel: string; // label in header dropdown
  gridTitle: string; // short label for homepage services grid / related cards
  group: ServiceGroup;
  icon: string; // Icon.astro name used on the services grid / related cards
  title: string; // <title>
  h1Lines: string[]; // hero <h1>, one entry per visual line
  metaDescription: string; // <meta description>
}

export const homepage = {
  slug: "",
  // Homepage carries the most domain authority, so it targets our highest-volume
  // term ("tree service boone nc" ~70/mo) rather than Deep Gap (home base, but
  // ~zero search volume). Deep Gap still leads the "local, based right here"
  // story in the hero, about section, and GBP/NAP — just not the title/H1.
  title: "Boone NC Tree Service & Removal | River Birch",
  h1Lines: [
    "Local, Fully-Insured Tree Removal & Storm Cleanup",
    "Serving Boone & the High Country",
  ],
  metaDescription:
      "Boone, NC tree service: tree removal, storm and ice cleanup, trimming and stump grinding. Fully insured, 5.0★ on Google. Free estimates: (828) 818-8505.",
} as const;

export const services: Service[] = [
  {
    slug: "tree-removal",
    navLabel: "Tree Removal",
    gridTitle: "Tree Removal",
    group: "removal",
    icon: "tree",
    title: "Tree Removal in Boone & Deep Gap, NC | River Birch",
    h1Lines: ["Tree Removal in Boone", "& the High Country, NC"],
    metaDescription:
      "Safe, fully insured tree removal in Boone, Deep Gap and the High Country, including trees near homes and power lines. Free estimates: (828) 818-8505.",
  },
  {
    slug: "storm-damage-tree-removal",
    navLabel: "Emergency Storm & Ice Cleanup",
    gridTitle: "Emergency Storm & Ice Cleanup",
    group: "removal",
    icon: "storm",
    title: "Emergency Storm & Ice Damage Tree Removal | Boone, NC",
    h1Lines: ["Emergency Storm &", "Ice Damage Tree Cleanup"],
    metaDescription:
      "Tree down from a storm or ice? Priority emergency tree removal in Boone, Deep Gap and the High Country. Fully insured, fast response. Call (828) 818-8505.",
  },
  {
    slug: "land-clearing",
    navLabel: "Land, Lot & Driveway Clearing",
    gridTitle: "Land & Lot Clearing",
    group: "removal",
    icon: "wind",
    title: "Land & Lot Clearing in Boone, NC | River Birch",
    h1Lines: ["Land, Lot & Driveway Clearing", "in Boone & the High Country"],
    metaDescription:
      "Building or opening up a mountain lot? Land, lot and driveway clearing in Boone and the High Country. Fully insured. Free estimates: (828) 818-8505.",
  },
  {
    slug: "tree-trimming-pruning",
    navLabel: "Tree Trimming & Pruning",
    gridTitle: "Tree Trimming & Pruning",
    group: "care",
    icon: "tree",
    title: "Tree Trimming & Pruning | Boone & the High Country, NC",
    h1Lines: ["Tree Trimming & Pruning", "in Boone & the High Country"],
    metaDescription:
      "Tree trimming and pruning in Boone, Blowing Rock and the High Country to keep your trees healthy and safe. Fully insured. Call (828) 818-8505.",
  },
  {
    slug: "stump-grinding",
    navLabel: "Stump Grinding",
    gridTitle: "Stump Grinding",
    group: "care",
    icon: "hazard",
    title: "Stump Grinding in Boone & Deep Gap, NC | River Birch",
    h1Lines: ["Stump Grinding in Boone", "& Deep Gap, NC"],
    metaDescription:
      "Stump grinding in Boone, Deep Gap and the High Country. We grind below grade so you get your yard back. Fully insured. Free estimates: (828) 818-8505.",
  },
  {
    slug: "view-clearing",
    navLabel: "View Clearing",
    gridTitle: "View Clearing",
    group: "care",
    icon: "wind",
    title: "View Clearing in Boone & Blowing Rock, NC | River Birch",
    h1Lines: ["View Clearing in Boone,", "Blowing Rock & the High Country"],
    metaDescription:
      "Get your mountain view back without clear-cutting. Selective view clearing in Boone, Blowing Rock and the High Country. Fully insured. Call (828) 818-8505.",
  },
  {
    slug: "tree-planting-transplanting",
    navLabel: "Tree Planting & Transplanting",
    gridTitle: "Planting & Transplanting",
    group: "care",
    icon: "tree",
    title: "Tree Planting & Transplanting in Boone | River Birch",
    h1Lines: ["Tree Planting & Transplanting", "in the High Country, NC"],
    metaDescription:
      "Tree planting and transplanting in Watauga, Ashe and Avery Counties with species hardy to the High Country. Fully insured. Call (828) 818-8505.",
  },
];

export const servicesByGroup = {
  removal: services.filter((s) => s.group === "removal"),
  care: services.filter((s) => s.group === "care"),
};

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
