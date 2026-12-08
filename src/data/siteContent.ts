export interface NavItem {
  label: string;
  to: string;
}

export interface HeroSlideItem {
  id: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  subtitle: string;
  ctaLabel: string;
  ctaTo: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  isMultilayerSilk?: boolean;
  tone: 'silk' | 'emerald' | 'model' | 'gold' | 'custom';
}

export interface CategoryShowcaseItem {
  id: 'diamond' | 'gold' | 'silver' | 'gems';
  name: string;
  to: string;
  image: string;
  altImage: string;
  imageAlt: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  subtitle: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  initial: string;
  location: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const BRAND_INFO = {
  name: 'AUM GROUP INC.',
  tagline: 'Elegance. Forever.',
  categoriesSummaryLine1: 'Natural & lab-grown diamonds',
  categoriesSummaryLine2: 'Gemstones · Gold · Silver',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  email: 'info@aumgroupinc.com',
  emailHref: 'mailto:info@aumgroupinc.com',
  location: 'Mumbai, India',
  copyright: '© 2026 AUM GROUP INC. All rights reserved.',
};

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Collections', to: '/collections' },
  { label: 'Contact', to: '/contact' },
];

export const COLLECTION_SUBLINKS: NavItem[] = [
  { label: 'All Collections', to: '/collections' },
  { label: 'Diamond Collection', to: '/collections/diamond' },
  { label: 'Gold Collection', to: '/collections/gold' },
  { label: 'Silver Collection', to: '/collections/silver' },
  { label: 'Gems Collection', to: '/collections/gems' },
];

export const HERO_CONTENT = {
  eyebrow: 'WELCOME TO AUM GROUP INC',
  headingLine1: 'YOUR STYLE, OUR',
  headingLine2: 'CRAFTSMANSHIP',
  subtitle: 'Timeless jewellery for every generation',
};

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'timeless-elegance',
    eyebrow: 'WELCOME TO AUM GROUP INC',
    headingLine1: 'YOUR STYLE, OUR',
    headingLine2: 'CRAFTSMANSHIP',
    subtitle: 'Timeless jewellery for every generation',
    ctaLabel: 'Explore Collections',
    ctaTo: '/collections',
    image: '/assets/home/hero-silk-bg.webp',
    imageAlt: 'Pair of gold diamond solitaire rings mirrored on flowing midnight navy silk',
    isMultilayerSilk: true,
    tone: 'silk',
  },
  {
    id: 'royal-emerald',
    eyebrow: 'ROYAL EMERALD',
    headingLine1: 'PRECISION IN',
    headingLine2: 'EVERY FACET',
    subtitle: 'Natural emerald and diamond parure crafted under studio brilliance',
    ctaLabel: 'Explore Gems',
    ctaTo: '/collections/gems',
    image: '/assets/home/precision-emerald-set.webp',
    imageAlt: 'Emerald and diamond high-jewellery necklace and matching earrings on dark velvet display',
    tone: 'emerald',
  },
  {
    id: 'modern-elegance',
    eyebrow: 'MODERN ELEGANCE',
    headingLine1: 'RADIANCE IN',
    headingLine2: 'QUIET FORM',
    subtitle: 'Luminous diamond rings and bracelets tailored for contemporary grace',
    ctaLabel: 'Explore Diamonds',
    ctaTo: '/collections/diamond',
    image: '/assets/home/editorial-model-1920w.webp',
    mobileImage: '/assets/home/editorial-model-mobile-768w.webp',
    imageAlt: 'Editorial portrait featuring pavé diamond ring and tennis bracelet in midnight navy',
    tone: 'model',
  },
  {
    id: 'golden-heritage',
    eyebrow: 'GOLDEN HERITAGE',
    headingLine1: 'SCULPTED IN',
    headingLine2: 'WARM GOLD',
    subtitle: 'Halo solitaires, pear pendants, and bangles against deep navy satin',
    ctaLabel: 'Explore Gold',
    ctaTo: '/collections/gold',
    image: '/assets/home/hero-golden-heritage.webp',
    imageAlt: 'Yellow gold diamond halo ring, pear pendant, and bangle draped over midnight navy silk',
    tone: 'gold',
  },
  {
    id: 'crafted-for-you',
    eyebrow: 'CRAFTED FOR YOU',
    headingLine1: 'FROM IDEA TO',
    headingLine2: 'MASTERPIECE',
    subtitle: 'Bespoke jewellery sketches transformed into personal heirlooms',
    ctaLabel: 'Design Your Own Piece',
    ctaTo: '/custom-jewellery',
    image: '/assets/home/custom-jewellery-pedestal.webp',
    imageAlt: 'Jewellery design card beside finished floral marquise diamond studs on a studio pedestal',
    tone: 'custom',
  },
];

export const BRAND_INTRO_CONTENT = {
  statementLine1: "A legacy of elegance, crafting jewellery that celebrates life's",
  statementLine2: 'most precious moments.',
  substatement: 'Inspired by tradition. Designed for today.',
};

export const HOMEPAGE_CATEGORIES: CategoryShowcaseItem[] = [
  {
    id: 'diamond',
    name: 'Diamond',
    to: '/collections/diamond',
    image: '/assets/home/cat-diamond.webp',
    altImage: '/assets/catalog/prod-1-a.webp',
    imageAlt: 'High-resolution brilliant-cut loose diamond on soft light studio surface',
  },
  {
    id: 'gold',
    name: 'Gold',
    to: '/collections/gold',
    image: '/assets/home/cat-gold.webp',
    altImage: '/assets/catalog/prod-14-a.webp',
    imageAlt: 'Elegant yellow gold six-prong diamond solitaire ring',
  },
  {
    id: 'silver',
    name: 'Silver',
    to: '/collections/silver',
    image: '/assets/home/cat-silver.webp',
    altImage: '/assets/catalog/prod-10-a.webp',
    imageAlt: 'Refined silver and pavé diamond half-eternity band ring',
  },
  {
    id: 'gems',
    name: 'Gems',
    to: '/collections/gems',
    image: '/assets/home/cat-gems.webp',
    altImage: '/assets/catalog/prod-11-a.webp',
    imageAlt: 'Rich emerald-cut green gemstone on neutral studio surface',
  },
];

export const PRECISION_CONTENT = {
  headingLine1: 'PRECISION IN',
  headingLine2: 'EVERY DETAIL',
  description:
    'Explore finely crafted jewellery where modern design meets timeless elegance and lasting brilliance.',
  ctaLabel: 'EXPLORE COLLECTION',
  ctaTo: '/collections',
  image: '/assets/home/precision-emerald-set.webp',
  imageAlt:
    'Emerald and diamond necklace with matching drop earrings displayed on dark velvet stand',
};

export const BRAND_BENEFITS: BenefitItem[] = [
  {
    id: 'quality',
    title: 'PREMIUM QUALITY',
    subtitle: 'Exceptional jewellery standards.',
  },
  {
    id: 'trusted',
    title: 'TRUSTED BRAND',
    subtitle: 'Authenticity and transparency.',
  },
  {
    id: 'packaging',
    title: 'LUXURY PACKAGING',
    subtitle: 'An unforgettable presentation.',
  },
  {
    id: 'support',
    title: 'DEDICATED SUPPORT',
    subtitle: 'Assistance whenever you need it.',
  },
];

export const EDITORIAL_SHOWCASE_CONTENT = {
  headingLine1: 'YOUR STYLE, OUR',
  headingLine2: 'CRAFTSMANSHIP',
  sublabel: 'FINE JEWELLERY COLLECTION',
  ctaLabel: 'EXPLORE COLLECTION',
  ctaTo: '/collections',
  leftImage: '/assets/home/collage-left-necklace.webp',
  leftAlt: 'Model wearing a graduated diamond tennis necklace in tailored dark navy blazer',
  centerImage: '/assets/home/collage-center-model.webp',
  centerAlt: 'Editorial portrait featuring fine diamond ring, gold hoop earring, and diamond bracelet',
  topRightImage: '/assets/home/collage-top-craft.webp',
  topRightAlt: 'Master jeweller setting a precision-cut diamond into a gold ring with tweezers',
  bottomRightImage: '/assets/home/collage-bottom-earrings.webp',
  bottomRightAlt: 'Pair of circular diamond halo earrings resting on midnight navy silk',
};

export const TESTIMONIALS_CONTENT = {
  eyebrow: 'CLIENT REVIEWS',
  headingPrefix: 'What Our',
  headingHighlight: 'Clients',
  headingSuffix: 'Say',
  pillars: ['REAL EXPERIENCES', 'GENUINE FEEDBACK', 'TRUSTED BY CLIENTS'],
  items: [
    {
      id: 'aarav',
      quote:
        'The craftsmanship and attention to detail are truly exceptional. My custom ring turned out beyond my expectations.',
      name: 'Aarav Mehta',
      initial: 'A',
      location: 'Ahmedabad, India',
    },
    {
      id: 'priya',
      quote:
        'A truly personalised experience. The team understood my vision perfectly and created a stunning, unique piece.',
      name: 'Priya Shah',
      initial: 'P',
      location: 'Surat, India',
    },
    {
      id: 'rohan',
      quote:
        'Exceptional quality, elegant designs and a very professional team. Highly recommended!',
      name: 'Rohan Desai',
      initial: 'R',
      location: 'Mumbai, India',
    },
  ] as TestimonialItem[],
};

export const CUSTOM_JEWELLERY_CONTENT = {
  heading: 'Custom Jewellery',
  byline: 'By Aum Group Inc.',
  pillars: ['YOUR IDEA', 'OUR DESIGN', 'YOUR JEWELLERY'],
  steps: [
    { id: 'idea', line1: 'Share', line2: 'Your Idea' },
    { id: 'design', line1: 'Design', line2: '& Approve' },
    { id: 'craft', line1: 'We', line2: 'Craft It' },
  ],
  ctaLabel: 'DESIGN YOUR OWN PIECE',
  ctaTo: '/custom-jewellery',
  image: '/assets/home/custom-jewellery-pedestal.webp',
  imageAlt:
    'Bespoke floral marquise diamond earrings alongside their hand-rendered jewellery design card on a black display pedestal',
};

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Collections', to: '/collections' },
  { label: 'Shop', to: '/collections' },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_SUPPORT_LINKS: NavItem[] = [
  { label: 'FAQs', to: '/faq' },
  { label: 'Shipping', to: '/shipping-and-returns' },
  { label: 'Returns', to: '/shipping-and-returns#returns' },
  { label: 'Track Order', to: '/track-order' },
  { label: 'Customer Care', to: '/contact' },
];

export const FOOTER_LEGAL_LINKS: NavItem[] = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'Sitemap', to: '/sitemap' },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Do you craft custom and bespoke jewellery designs?',
    answer:
      'Yes. Through our Custom Jewellery studio in Mumbai, you can share a sketch, inspiration photo, or design brief. Our designers prepare a detailed CAD and proportion layout for your approval before our master goldsmiths handcraft your piece.',
  },
  {
    question: 'What metals and stones does AUM GROUP INC. work with?',
    answer:
      'We work across natural and lab-grown diamonds, precious coloured gemstones, hallmarked gold, and fine sterling silver. Material availability and stone specifications are confirmed individually for each collection piece or bespoke order.',
  },
  {
    question: 'How do I request pricing or availability for a piece?',
    answer:
      'Because precious metal weights and natural gemstone specifications vary by customisation, pricing and stone dossiers are shared directly by our concierge team upon enquiry. Use the product detail enquiry action or Contact Us page to connect with us.',
  },
  {
    question: 'Are third-party gemological certificates available?',
    answer:
      'Independent grading documentation (such as GIA or IGI reports) may accompany eligible diamonds and gemstones where specified at the time of consultation and purchase.',
  },
  {
    question: 'How can I schedule a consultation or viewing?',
    answer:
      'You may reach our Mumbai studio via email at info@aumgroupinc.com, by telephone at +91 98765 43210, or by submitting our Contact or Custom Jewellery enquiry forms.',
  },
];
