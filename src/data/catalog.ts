export type CollectionDepartment = 'Diamond' | 'Gold' | 'Silver' | 'Gems';
export type JewelleryCategoryType = 'Earrings' | 'Bracelets' | 'Ring' | 'Necklace';

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  bestsellerLabel?: string;
  department: CollectionDepartment;
  category: JewelleryCategoryType;
  metal: string;
  stoneSummary: string;
  primaryImage: string;
  secondaryImage: string;
  gallery: string[];
  description: string;
  specifications: string[];
  sizes: string[];
  isBestseller?: boolean;
}

export const PRODUCTS: ProductItem[] = [
  // Four Bestsellers from approved PDF blueprint (exact order & labels)
  {
    id: 'AUM-SL-01',
    slug: 'silver-twisted-drop-earrings',
    name: 'Sculpted Twist Drop Earrings',
    bestsellerLabel: 'Earrings',
    department: 'Silver',
    category: 'Earrings',
    metal: 'Fine Sterling Silver',
    stoneSummary: 'Micro-Pavé White Accents',
    primaryImage: '/assets/home/bestseller-earrings.webp',
    secondaryImage: '/assets/catalog/prod-4-a.webp',
    gallery: ['/assets/home/bestseller-earrings.webp', '/assets/catalog/prod-4-a.webp'],
    description:
      'Fluid infinity-inspired drop earrings crafted in luminous fine silver, accented along the inner contour for delicate movement and light.',
    specifications: [
      'Precious Metal: Fine Sterling Silver',
      'Finish: High-mirror rhodium polish',
      'Closure: Secure butterfly post',
      'Pricing & specifications confirmed on enquiry',
    ],
    sizes: ['Standard Drop'],
    isBestseller: true,
  },
  {
    id: 'AUM-GD-01',
    slug: 'gold-laurel-link-bracelet',
    name: 'Laurel Foliage Link Bracelet',
    bestsellerLabel: 'Bracelets',
    department: 'Gold',
    category: 'Bracelets',
    metal: 'Yellow Gold',
    stoneSummary: 'Luminous Diamond-Cut Links',
    primaryImage: '/assets/home/bestseller-bracelets.webp',
    secondaryImage: '/assets/catalog/prod-5-a.webp',
    gallery: ['/assets/home/bestseller-bracelets.webp', '/assets/catalog/prod-5-a.webp'],
    description:
      'An articulated botanical-link bracelet sculpted in warm yellow gold, balancing sculptural relief with effortless wrist drape.',
    specifications: [
      'Precious Metal: Yellow Gold',
      'Articulation: Hand-assembled flexible foliage links',
      'Clasp: Integrated box clasp with safety latch',
      'Pricing & specifications confirmed on enquiry',
    ],
    sizes: ['16.5 cm', '17.5 cm', '18.5 cm'],
    isBestseller: true,
  },
  {
    id: 'AUM-DM-01',
    slug: 'diamond-six-prong-solitaire-ring',
    name: 'Six-Prong Pavé Solitaire Ring',
    bestsellerLabel: 'Ring',
    department: 'Diamond',
    category: 'Ring',
    metal: 'White Gold / Platinum',
    stoneSummary: 'Brilliant-Cut Solitaire & Pavé Band',
    primaryImage: '/assets/home/bestseller-ring.webp',
    secondaryImage: '/assets/catalog/prod-1-a.webp',
    gallery: ['/assets/home/bestseller-ring.webp', '/assets/catalog/prod-1-a.webp'],
    description:
      'A classic six-prong cathedral solitaire crown paired with a slender micro-pavé band engineered for timeless brilliance from every angle.',
    specifications: [
      'Centre Stone: Round Brilliant-Cut Diamond',
      'Setting: Six-prong elevated basket with pavé shoulders',
      'Metal Options: White Gold or Platinum (tailored to order)',
      'Pricing & stone options confirmed on enquiry',
    ],
    sizes: ['IN 10', 'IN 12', 'IN 14', 'IN 16', 'Custom Size'],
    isBestseller: true,
  },
  {
    id: 'AUM-GM-01',
    slug: 'sapphire-floral-pear-necklace',
    name: 'Royal Sapphire Pear Pendant Necklace',
    bestsellerLabel: 'Necklace',
    department: 'Gems',
    category: 'Necklace',
    metal: 'Yellow Gold',
    stoneSummary: 'Pear-Cut Blue Gemstone & Halo',
    primaryImage: '/assets/home/bestseller-necklace.webp',
    secondaryImage: '/assets/catalog/prod-3-a.webp',
    gallery: ['/assets/home/bestseller-necklace.webp', '/assets/catalog/prod-3-a.webp'],
    description:
      'A vivid pear-cut blue sapphire framed in a luminous white diamond halo and suspended beneath a delicate floral cluster on a fine gold chain.',
    specifications: [
      'Centre Gemstone: Pear-Cut Blue Sapphire',
      'Surround: Brilliant-cut halo and floral bail',
      'Chain: Fine cable link in Yellow Gold',
      'Pricing & gemstone dossier confirmed on enquiry',
    ],
    sizes: ['40 cm (16")', '45 cm (18")'],
    isBestseller: true,
  },

  // Curated Collection Catalogue Pieces (Diamond, Gold, Silver, Gems)
  {
    id: 'AUM-DM-02',
    slug: 'brilliant-solitaire-gold-band',
    name: 'Classic Gold Solitaire Ring',
    department: 'Diamond',
    category: 'Ring',
    metal: 'Yellow Gold',
    stoneSummary: 'Six-Prong Round Brilliant Diamond',
    primaryImage: '/assets/home/cat-gold.webp',
    secondaryImage: '/assets/catalog/prod-7-a.webp',
    gallery: ['/assets/home/cat-gold.webp', '/assets/catalog/prod-7-a.webp'],
    description:
      'Polished yellow gold meets a crisp six-prong diamond mount, celebrating pure architectural proportion and light return.',
    specifications: [
      'Stone: Round Brilliant Diamond (Natural or Lab-Grown)',
      'Band: Comfort-fit tapered shank',
      'Pricing & stone options confirmed on enquiry',
    ],
    sizes: ['IN 10', 'IN 12', 'IN 14', 'Custom Size'],
  },
  {
    id: 'AUM-DM-03',
    slug: 'graduated-diamond-tennis-necklace',
    name: 'Riviera Diamond Tennis Necklace',
    department: 'Diamond',
    category: 'Necklace',
    metal: 'White Gold',
    stoneSummary: 'Matched Round Brilliant Diamonds',
    primaryImage: '/assets/home/collage-left-necklace.webp',
    secondaryImage: '/assets/catalog/prod-3-a.webp',
    gallery: ['/assets/home/collage-left-necklace.webp', '/assets/catalog/prod-3-a.webp'],
    description:
      'A continuous line of precision-matched round brilliant diamonds engineered to sit flat and luminous along the collarbone.',
    specifications: [
      'Articulation: Low-profile four-prong links',
      'Clasp: Double-safety concealed box lock',
      'Pricing & carat weights confirmed on enquiry',
    ],
    sizes: ['40 cm', '42.5 cm', '45 cm'],
  },
  {
    id: 'AUM-DM-04',
    slug: 'circular-halo-diamond-earrings',
    name: 'Aureole Circular Diamond Earrings',
    department: 'Diamond',
    category: 'Earrings',
    metal: 'White Gold',
    stoneSummary: 'Shared-Prong Round Diamonds',
    primaryImage: '/assets/home/collage-bottom-earrings.webp',
    secondaryImage: '/assets/catalog/prod-4-b.webp',
    gallery: ['/assets/home/collage-bottom-earrings.webp', '/assets/catalog/prod-4-b.webp'],
    description:
      'Open circular wreaths of graduated brilliant-cut diamonds suspended from a crisp solitaire post for effortless evening radiance.',
    specifications: [
      'Setting: Open gallery shared-prong mount',
      'Finish: Mirror white gold',
      'Pricing & carat weights confirmed on enquiry',
    ],
    sizes: ['Standard Pair'],
  },
  {
    id: 'AUM-DM-05',
    slug: 'eternity-pavé-diamond-bracelet',
    name: 'Bezel-Framed Diamond Tennis Bracelet',
    department: 'Diamond',
    category: 'Bracelets',
    metal: 'White Gold / Platinum',
    stoneSummary: 'Halo-Linked Round Diamonds',
    primaryImage: '/assets/catalog/prod-12-a.webp',
    secondaryImage: '/assets/home/collage-center-model.webp',
    gallery: ['/assets/catalog/prod-12-a.webp', '/assets/home/collage-center-model.webp'],
    description:
      'A sleek, fluid tennis bracelet crafted with individually balanced links for daily elegance and evening poise.',
    specifications: [
      'Link Profile: Articulated comfort links',
      'Clasp: Concealed tongue with twin figure-eight safeties',
      'Pricing & carat weights confirmed on enquiry',
    ],
    sizes: ['16.5 cm', '17.5 cm', '18.5 cm'],
  },
  {
    id: 'AUM-GD-02',
    slug: 'floral-marquise-gold-studs',
    name: 'Flora Marquise Diamond Gold Studs',
    department: 'Gold',
    category: 'Earrings',
    metal: 'Yellow Gold',
    stoneSummary: 'Six-Petal Marquise & Round Centre',
    primaryImage: '/assets/home/custom-jewellery-pedestal.webp',
    secondaryImage: '/assets/catalog/prod-6-a.webp',
    gallery: ['/assets/home/custom-jewellery-pedestal.webp', '/assets/catalog/prod-6-a.webp'],
    description:
      'Six marquise-cut diamonds arranged in warm milgrain yellow gold petals around a bright solitaire centre.',
    specifications: [
      'Precious Metal: Yellow Gold with fine beaded tips',
      'Post: Threaded secure backing',
      'Available as collection piece or bespoke customisation',
    ],
    sizes: ['Standard Studs'],
  },
  {
    id: 'AUM-GD-03',
    slug: 'sculpted-gold-eternity-band',
    name: 'Heritage Yellow Gold Band',
    department: 'Gold',
    category: 'Ring',
    metal: 'Yellow Gold',
    stoneSummary: 'Hand-Finished Precious Gold',
    primaryImage: '/assets/catalog/prod-14-a.webp',
    secondaryImage: '/assets/catalog/prod-14-b.webp',
    gallery: ['/assets/catalog/prod-14-a.webp', '/assets/catalog/prod-14-b.webp'],
    description:
      'Richly finished yellow gold crafted with timeless silhouette balance for milestone celebrations and heirloom stacking.',
    specifications: [
      'Precious Metal: Solid Yellow Gold',
      'Interior: Smooth comfort profile',
      'Pricing & weight confirmed on enquiry',
    ],
    sizes: ['IN 10', 'IN 12', 'IN 14', 'IN 16'],
  },
  {
    id: 'AUM-GD-04',
    slug: 'aurelia-gold-pendant-chain',
    name: 'Aurelia Solitaire Gold Necklace',
    department: 'Gold',
    category: 'Necklace',
    metal: 'Yellow Gold',
    stoneSummary: 'Fine Gold Pendant Design',
    primaryImage: '/assets/catalog/prod-8-a.webp',
    secondaryImage: '/assets/catalog/prod-8-b.webp',
    gallery: ['/assets/catalog/prod-8-a.webp', '/assets/catalog/prod-8-b.webp'],
    description:
      'Clean architectural lines rendered in warm yellow gold, designed to rest lightly at the neckline alone or layered.',
    specifications: [
      'Precious Metal: Yellow Gold',
      'Chain Length: Adjustable 40–45 cm',
      'Pricing & specifications confirmed on enquiry',
    ],
    sizes: ['40–45 cm Adjustable'],
  },
  {
    id: 'AUM-SL-02',
    slug: 'silver-eternity-pavé-band',
    name: 'Luminance Half-Eternity Silver Band',
    department: 'Silver',
    category: 'Ring',
    metal: 'Fine Sterling Silver',
    stoneSummary: 'Shared-Prong White Stone Row',
    primaryImage: '/assets/home/cat-silver.webp',
    secondaryImage: '/assets/catalog/prod-10-a.webp',
    gallery: ['/assets/home/cat-silver.webp', '/assets/catalog/prod-10-a.webp'],
    description:
      'A sleek half-eternity band in bright fine silver set with evenly calibrated stones for crisp, understated sparkle.',
    specifications: [
      'Precious Metal: Fine Sterling Silver',
      'Setting: Low-profile scalloped prongs',
      'Pricing & sizes confirmed on enquiry',
    ],
    sizes: ['IN 10', 'IN 12', 'IN 14', 'IN 16'],
  },
  {
    id: 'AUM-SL-03',
    slug: 'silver-minimal-tennis-bracelet',
    name: 'Sovereign Silver Link Bracelet',
    department: 'Silver',
    category: 'Bracelets',
    metal: 'Fine Sterling Silver',
    stoneSummary: 'Mirror-Polished Silver Links',
    primaryImage: '/assets/catalog/prod-15-a.webp',
    secondaryImage: '/assets/catalog/prod-15-b.webp',
    gallery: ['/assets/catalog/prod-15-a.webp', '/assets/catalog/prod-15-b.webp'],
    description:
      'Contemporary fine silver craftsmanship combining crisp geometric link work with fluid everyday wearability.',
    specifications: [
      'Precious Metal: Fine Sterling Silver',
      'Finish: Anti-tarnish rhodium polish',
      'Pricing & sizes confirmed on enquiry',
    ],
    sizes: ['17 cm', '18.5 cm'],
  },
  {
    id: 'AUM-SL-04',
    slug: 'silver-pendant-necklace',
    name: 'Celeste Silver Drop Necklace',
    department: 'Silver',
    category: 'Necklace',
    metal: 'Fine Sterling Silver',
    stoneSummary: 'Clean Minimal Silver Silhouette',
    primaryImage: '/assets/catalog/prod-13-a.webp',
    secondaryImage: '/assets/catalog/prod-13-b.webp',
    gallery: ['/assets/catalog/prod-13-a.webp', '/assets/catalog/prod-13-b.webp'],
    description:
      'Minimalist silver proportions crafted to catch ambient light with effortless quiet-luxury restraint.',
    specifications: [
      'Precious Metal: Fine Sterling Silver',
      'Chain: Fine box chain',
      'Pricing & sizes confirmed on enquiry',
    ],
    sizes: ['42 cm', '45 cm'],
  },
  {
    id: 'AUM-GM-02',
    slug: 'emerald-diamond-parure-set',
    name: 'Imperial Emerald & Diamond Suite',
    department: 'Gems',
    category: 'Necklace',
    metal: 'White Gold',
    stoneSummary: 'Pear-Drop Emeralds & Marquise Diamonds',
    primaryImage: '/assets/home/precision-emerald-set.webp',
    secondaryImage: '/assets/catalog/prod-2-a.webp',
    gallery: ['/assets/home/precision-emerald-set.webp', '/assets/catalog/prod-2-a.webp'],
    description:
      'A signature high-jewellery suite pairing vibrant pear-cut emeralds with diamond cluster garlands and matching chandelier drop earrings.',
    specifications: [
      'Gemstones: Matched Pear-Cut Green Emeralds & Diamonds',
      'Includes: Collar necklace with matching drop earrings available',
      'Bespoke commission & pricing confirmed on enquiry',
    ],
    sizes: ['Custom Collar Fit'],
  },
  {
    id: 'AUM-GM-03',
    slug: 'emerald-step-cut-ring',
    name: 'Octagonal Emerald Signature Ring',
    department: 'Gems',
    category: 'Ring',
    metal: 'White Gold / Platinum',
    stoneSummary: 'Step-Cut Green Emerald',
    primaryImage: '/assets/home/cat-gems.webp',
    secondaryImage: '/assets/catalog/prod-11-a.webp',
    gallery: ['/assets/home/cat-gems.webp', '/assets/catalog/prod-11-a.webp'],
    description:
      'An architectural step-cut emerald showcased for deep verdant saturation and crisp hall-of-mirrors facets.',
    specifications: [
      'Gemstone: Step-Cut Natural Emerald',
      'Mount: Bespoke four-claw architectural basket',
      'Pricing & stone selection confirmed on enquiry',
    ],
    sizes: ['IN 10', 'IN 12', 'IN 14', 'Custom Size'],
  },
  {
    id: 'AUM-GM-04',
    slug: 'emerald-chandelier-earrings',
    name: 'Verdant Drop Gemstone Earrings',
    department: 'Gems',
    category: 'Earrings',
    metal: 'White Gold',
    stoneSummary: 'Emerald Drops & Diamond Clusters',
    primaryImage: '/assets/catalog/prod-16-a.webp',
    secondaryImage: '/assets/catalog/prod-16-b.webp',
    gallery: ['/assets/catalog/prod-16-a.webp', '/assets/catalog/prod-16-b.webp'],
    description:
      'Articulated gemstone drop earrings balancing vivid emerald drops beneath luminous diamond foliage motifs.',
    specifications: [
      'Gemstones: Pear-cut gemstones & white diamonds',
      'Backing: Omega clip & post for balanced comfort',
      'Pricing & stone options confirmed on enquiry',
    ],
    sizes: ['Standard Pair'],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getBestsellers(): ProductItem[] {
  return PRODUCTS.filter((p) => p.isBestseller);
}
