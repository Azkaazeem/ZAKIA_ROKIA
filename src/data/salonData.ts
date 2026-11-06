export type RoutePath = '/' | '/services' | '/lookbook' | '/blog' | '/about' | '/contact';

export interface ServiceItem {
  id: string;
  name: string;
  category: 'bridal' | 'party' | 'hair' | 'skincare' | 'nails';
  categoryLabel: string;
  pricePkr: number;
  priceDisplay: string;
  duration: string;
  description: string;
  includes: string[];
  featured?: boolean;
  image: string;
}

export interface LookbookItem {
  id: string;
  title: string;
  category: 'Bridal' | 'Party Looks' | 'Hair' | 'Skincare' | 'Salon Tour';
  subtitle: string;
  artistNote: string;
  duration: string;
  image: string;
  aspect: 'tall' | 'wide' | 'standard';
  serviceId: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  tag: string;
  readTime: string;
  publishedDate: string;
  author: string;
  excerpt: string;
  image: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string;
  }[];
}

export interface Testimonial {
  id: string;
  category: string;
  clientName: string;
  occasion: string;
  rating: string;
  date: string;
  quote: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  badge: string;
  rating: string;
  reviewsCount: string;
  address: string;
  plusCode?: string;
  phone: string;
  hours: string;
  isFlagship?: boolean;
  specialties: string[];
  mapUrl: string;
}

export const IMAGES = {
  heroSalon: '/src/assets/images/hero_salon_interior_1793939326553.jpg',
  bridalPortrait: '/src/assets/images/bridal_artistry_portrait_1793939328051.jpg',
  partyHairBalayage: '/src/assets/images/party_hair_balayage_1793939329744.jpg',
  hydraGlowFacial: '/src/assets/images/hydra_glow_facial_1793939331852.jpg',
  nailArtManicure: '/src/assets/images/nail_art_manicure_1793939332807.jpg',
} as const;

export const BUSINESS_INFO = {
  name: 'Zakia Rukia Salon (Tariq Road)',
  shortName: 'Zakia Rukia Salon',
  tagline: 'Where Elegance Meets Artistry',
  category: 'Premium Ladies Beauty Salon & Spa',
  badgeText: 'Women-Owned · 4.7 ★ Rated (434 Google Reviews)',
  locationBadge: 'PECHS Block 2, Karachi',
  address:
    'Bungalow 187/J, Near Allah Wali Chowrangi, Near Tariq Road, Main Shahrah-e-Quaideen Road, Block 2 P.E.C.H.S., Karachi, Pakistan.',
  plusCode: 'V365+VH PECHS, Karachi',
  phone: '+92 330 3450222',
  phoneClean: '923303450222',
  workingHours: 'Mon – Sun: 11:00 AM – 8:30 PM',
  whatsappUrl: 'https://wa.me/923303450222',
  instagramUrl: 'https://instagram.com/zakiarukiasalon',
  facebookUrl: 'https://facebook.com/zakiarukiasalon',
  googleMapsUrl: 'https://maps.google.com/?cid=13108253165261492081',
};

export const MARQUEE_ITEMS = [
  'BRIDAL ARTISTRY',
  'SIGNATURE MAKEUP',
  'HYDRA FACIALS',
  'LUXURY HAIR CARE',
  'NAIL ART',
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Personal Care',
    subtitle: 'Bespoke Skin & Feature Consultation',
    description:
      'Every appointment begins with a one-on-one skin undertone and facial structure analysis so your base, eye blending, and hair contour complement your natural features.',
    metric: '100% Customized Undertone Matching',
  },
  {
    index: '02',
    title: 'Skilled Specialists',
    subtitle: 'Senior Bridal & Color Artisans',
    description:
      'Trained in modern HD airbrush techniques, French balayage, and non-invasive dermal hydration, our women-led team delivers consistent excellence even during peak wedding season.',
    metric: '7,600+ Verified Client Reviews Across Karachi',
  },
  {
    index: '03',
    title: 'Hygienic & Relaxing Ambiance',
    subtitle: 'Hospital-Grade Sterilization & Private Suites',
    description:
      'From single-use waxing applicators and autoclaved manicure instruments to serene private bridal dressing suites in PECHS Block 2, your comfort and safety come first.',
    metric: '4.7 ★ Rated at Tariq Road Flagship',
  },
];

export const SIGNATURE_HIGHLIGHTS = [
  {
    id: 'sig-bridal',
    serviceId: 'bridal-barat-signature',
    number: '01',
    title: 'Bridal Makeup',
    category: 'Bridal Artistry',
    priceFrom: 'PKR 45,000',
    duration: '180 min',
    description:
      'Luminous, crease-proof HD and glass-skin bridal transformations with bespoke eye artistry, premium lashes, jewelry setting, and regal dupatta draping.',
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'sig-party',
    serviceId: 'party-hd-glam',
    number: '02',
    title: 'Party Makeup & Hair Styling',
    category: 'Occasion Glam',
    priceFrom: 'PKR 8,500',
    duration: '75 min',
    description:
      'Flawless soft-glam or red-carpet evening makeup paired with structured Hollywood waves, braided updos, and long-wear setting mist.',
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'sig-hair',
    serviceId: 'hair-balayage-luxury',
    number: '03',
    title: 'Luxury Hair Color & Balayage',
    category: 'Hair Couture',
    priceFrom: 'PKR 18,000',
    duration: '150 min',
    description:
      'Ammonia-free dimensional balayage, caramel baby-lights, Brazilian keratin smoothing, and bond-repairing hair botox therapies.',
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'sig-facial',
    serviceId: 'skin-hydra-platinum',
    number: '04',
    title: 'Hydra & Glow Facials',
    category: 'Clinical Skincare',
    priceFrom: 'PKR 7,500',
    duration: '75 min',
    description:
      'Multi-step clinical HydraFacial, Janssen brightening rituals, and cryo-oxygen infusion for instant bridal radiance and pore refinement.',
    image: IMAGES.hydraGlowFacial,
  },
  {
    id: 'sig-nails',
    serviceId: 'nails-gel-couture',
    number: '05',
    title: 'Manicure, Pedicure & Gel Nails',
    category: 'Nail Studio',
    priceFrom: 'PKR 4,500',
    duration: '60 min',
    description:
      'Russian cuticle care, builder gel overlays, pearl-chrome bridal nail art, and paraffin spa pedicures using sterilized stainless tools.',
    image: IMAGES.nailArtManicure,
  },
  {
    id: 'sig-waxing',
    serviceId: 'grooming-hygiene-wax',
    number: '06',
    title: 'Hygiene Face & Body Waxing',
    category: 'Spa Grooming',
    priceFrom: 'PKR 3,800',
    duration: '60 min',
    description:
      'Zero-double-dip Rica fruit and sensitive-skin honey waxing with soothing post-epilation botanical lotion and precision brow threading.',
    image: IMAGES.heroSalon,
  },
];

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'bridal', label: 'Bridal Packages' },
  { id: 'party', label: 'Party & Occasion Makeup' },
  { id: 'hair', label: 'Hair Services' },
  { id: 'skincare', label: 'Skincare & Facials' },
  { id: 'nails', label: 'Nails & Grooming' },
] as const;

export const FULL_SERVICES_MENU: ServiceItem[] = [
  // 1. Bridal Packages
  {
    id: 'bridal-barat-signature',
    name: 'Signature Barat Bridal Artistry',
    category: 'bridal',
    categoryLabel: 'Bridal Packages',
    pricePkr: 65000,
    priceDisplay: 'PKR 65,000',
    duration: '3.5 Hours',
    description:
      'Our flagship Barat bridal experience by senior artists. Engineered for 14-hour humidity resistance with luminous HD base, intricate cut-crease or soft bronze eye artistry, mink lashes, contour sculpting, and royal double-dupatta setting.',
    includes: [
      'Pre-bridal skin prep & hydrating primer infusion',
      'HD Waterproof air-blended foundation & décolletage glow',
      '3D silk lashes, bespoke hair styling & fresh floral pinning',
      'Complete heavy bridal jewelry & double dupatta setting',
    ],
    featured: true,
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'bridal-walima-dewy',
    name: 'Walima Porcelain & Glass-Skin Bridal',
    category: 'bridal',
    categoryLabel: 'Bridal Packages',
    pricePkr: 60000,
    priceDisplay: 'PKR 60,000',
    duration: '3 Hours',
    description:
      'Designed for pastel, silver, and champagne Walima ensembles. Focuses on a breathable, lit-from-within porcelain finish, soft rose-quartz or cool-toned shimmer eyes, and romantic vintage waves.',
    includes: [
      'Cryo-cooling facial massage before makeup application',
      'Luminous glass-skin HD base with zero caking',
      'Hollywood waves or sculpted updo with veil pinning',
      'Complimentary touch-up lip kit for the event',
    ],
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'bridal-nikah-engagement',
    name: 'Nikah, Mayun & Engagement Editorial Look',
    category: 'bridal',
    categoryLabel: 'Bridal Packages',
    pricePkr: 42000,
    priceDisplay: 'PKR 42,000',
    duration: '2.5 Hours',
    description:
      'Soft, camera-ready elegance for daytime Nikah ceremonies, intimate engagements, or vibrant Mehndi nights. Balances fresh skin texture with defined eyes and effortless hair styling.',
    includes: [
      'Breathable dewy skin finish suitable for daylight photography',
      'Custom eye blending (monochromatic rose, peach, or bronze)',
      'Traditional paranda, floral gajra, or modern sleek bun styling',
      'Full dupatta & tikka/jhoomar secure setting',
    ],
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'bridal-royal-complete',
    name: '2-Day Barat + Walima Royal Bridal Bundle',
    category: 'bridal',
    categoryLabel: 'Bridal Packages',
    pricePkr: 115000,
    priceDisplay: 'PKR 115,000',
    duration: '2 Events + Pre-Bridal Day',
    description:
      'Comprehensive bridal package combining both Barat and Walima signature appointments plus a complimentary pre-bridal Janssen Brightening Facial, full body Rica wax, and Russian manicure-pedicure.',
    includes: [
      'Barat & Walima Signature Makeup by Senior Master Artist',
      'Pre-event Janssen Platinum Glow Facial (3 days prior)',
      'Full body Rica wax, brow shaping & gel polish mani-pedi',
      'Priority private bridal suite reservation at Tariq Road branch',
    ],
    featured: true,
    image: IMAGES.bridalPortrait,
  },

  // 2. Party & Occasion Makeup
  {
    id: 'party-hd-glam',
    name: 'HD Signature Evening Party Makeup',
    category: 'party',
    categoryLabel: 'Party & Occasion Makeup',
    pricePkr: 12500,
    priceDisplay: 'PKR 12,500',
    duration: '75 Mins',
    description:
      'High-definition evening glam for wedding guests and close family. Includes flawless full-coverage yet weightless base, smokey or halo shimmer eyes, luxury lashes, and signature blow-dry or curls.',
    includes: [
      'HD long-wear foundation matched to your exact undertone',
      '3D faux-mink lashes & precision eye blending',
      'Choice of voluminous curls, straight blow-dry, or sleek bun',
      'Complimentary single dupatta pinning',
    ],
    featured: true,
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'party-soft-glam',
    name: 'Soft Glow No-Makeup Look & Hair Styling',
    category: 'party',
    categoryLabel: 'Party & Occasion Makeup',
    pricePkr: 9500,
    priceDisplay: 'PKR 9,500',
    duration: '60 Mins',
    description:
      'Our viral featherlight glow look praised by PECHS clients. Enhances your natural features with cream blush, satin skin finish, feathery brows, and soft brushed-out waves.',
    includes: [
      'Skin-like serum foundation & cream contour sculpting',
      'Soft neutral eye wash with individual lash clusters',
      'Bouncy blow-dry or beach waves',
      '12-hour hydrating mist lock',
    ],
    image: IMAGES.bridalPortrait,
  },
  {
    id: 'party-daytime-express',
    name: 'Daytime Soirée / High-Tea Glam',
    category: 'party',
    categoryLabel: 'Party & Occasion Makeup',
    pricePkr: 8500,
    priceDisplay: 'PKR 8,500',
    duration: '45 Mins',
    description:
      'Refined daytime polish for graduations, corporate dinners, dholkis, and Eid gatherings. Fresh radiant complexion with soft liner and polished hair styling.',
    includes: [
      'Luminous medium-coverage base that never oxidizes',
      'Soft winged liner or cashmere matte crease definition',
      'Express iron curls or volume blow-dry',
    ],
    image: IMAGES.partyHairBalayage,
  },

  // 3. Hair Services
  {
    id: 'hair-balayage-luxury',
    name: 'Bespoke French Balayage & Gloss Toning',
    category: 'hair',
    categoryLabel: 'Hair Services',
    pricePkr: 24000,
    priceDisplay: 'PKR 24,000',
    duration: '150 Mins',
    description:
      'Hand-painted dimensional caramel, espresso, or honey-ash ribbons tailored to South Asian hair textures, protected with bond-building plex multiplier and finished with a mirror-shine gloss.',
    includes: [
      'Strand test & customized color formulation',
      'Bond-repairing treatment mixed into lightener',
      'Root melt, custom gloss toner & signature blowout',
    ],
    featured: true,
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'hair-keratin-botox',
    name: 'Brazilian Keratin & Caviar Hair Botox Therapy',
    category: 'hair',
    categoryLabel: 'Hair Services',
    pricePkr: 22000,
    priceDisplay: 'PKR 22,000',
    duration: '140 Mins',
    description:
      'Eliminates 90% of Karachi coastal humidity frizz for up to 5 months while restoring amino acids, elasticity, and silk-like movement without flattening natural volume.',
    includes: [
      'Deep clarifying scalp & cuticle prep wash',
      'Formaldehyde-free keratin or caviar collagen infusion',
      'Micro-sealed thermal locking & sulfate-free aftercare guide',
    ],
    image: IMAGES.partyHairBalayage,
  },
  {
    id: 'hair-cut-blowdry',
    name: 'Couture Layer Cut & Volume Blow-Dry',
    category: 'hair',
    categoryLabel: 'Hair Services',
    pricePkr: 4800,
    priceDisplay: 'PKR 4,800',
    duration: '50 Mins',
    description:
      'Precision face-framing curtain bangs, butterfly layers, or blunt perimeter trim accompanied by a relaxing scalp massage and round-brush bouncy blowout.',
    includes: [
      'Face-shape consultation with senior hair stylist',
      'Nourishing argan mask wash & scalp massage',
      'Heat-protected round-brush volume styling',
    ],
    image: IMAGES.partyHairBalayage,
  },

  // 4. Skincare & Facials
  {
    id: 'skin-hydra-platinum',
    name: '7-Step Platinum Hydra-Glow Medi-Facial',
    category: 'skincare',
    categoryLabel: 'Skincare & Facials',
    pricePkr: 9500,
    priceDisplay: 'PKR 9,500',
    duration: '75 Mins',
    description:
      'Vortex hydro-dermabrasion, painless ultrasonic pore extraction, hyaluronic peptide infusion, cryo-globe sculpting, and LED photon therapy for instant glass skin.',
    includes: [
      'Deep vortex cleansing & gentle glycolic-salicylic peel',
      'Ultrasonic blackhead extraction & oxygen serum spray',
      'Cryo-cooling facial massage & LED collagen mask',
    ],
    featured: true,
    image: IMAGES.hydraGlowFacial,
  },
  {
    id: 'skin-janssen-brightening',
    name: 'Janssen Cosmeceutical Bridal Brightening Facial',
    category: 'skincare',
    categoryLabel: 'Skincare & Facials',
    pricePkr: 7500,
    priceDisplay: 'PKR 7,500',
    duration: '65 Mins',
    description:
      'Authentic German Janssen phyto-active vitamin C and mulberry extract protocol to fade tan, refine uneven tone, and deeply hydrate dull, stressed skin.',
    includes: [
      'Enzymatic exfoliation & steam ozone pore softening',
      'Janssen Melafadin ampoule lymphatic massage',
      'Alginate peel-off rubber mask + neck & shoulder massage',
    ],
    image: IMAGES.hydraGlowFacial,
  },

  // 5. Nails & Grooming
  {
    id: 'nails-gel-couture',
    name: 'Signature Spa Mani-Pedi + Gel Polish Artistry',
    category: 'nails',
    categoryLabel: 'Nails & Grooming',
    pricePkr: 6500,
    priceDisplay: 'PKR 6,500',
    duration: '70 Mins',
    description:
      'Complete hand and foot rejuvenation with sea-salt rose soak, callus smoothing, cuticle refinement, warm paraffin therapy, and chip-resistant UV gel polish.',
    includes: [
      'Autoclave-sterilized cuticle & nail shaping kit',
      'Rose-quartz sugar scrub & hydrating foot mask',
      'Long-wear French tip, cat-eye, or pearl-chrome gel finish',
    ],
    featured: true,
    image: IMAGES.nailArtManicure,
  },
  {
    id: 'grooming-hygiene-wax',
    name: 'Full Body Rica Waxing & Precision Threading',
    category: 'nails',
    categoryLabel: 'Nails & Grooming',
    pricePkr: 5200,
    priceDisplay: 'PKR 5,200',
    duration: '60 Mins',
    description:
      '100% hygienic single-spatula Italian Rica liposoluble waxing for full arms, full legs, and underarms, paired with soothing aloe-azulene oil and upper-lip/eyebrow threading.',
    includes: [
      'Imported Italian Rica wax tailored for sensitive skin',
      'Strict no-double-dip disposable spatula protocol',
      'Post-wax ingrown prevention serum & brow sculpting',
    ],
    image: IMAGES.nailArtManicure,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    category: 'Bridal Artistry',
    clientName: 'Ayesha Siddiqui',
    occasion: 'Barat Bridal Client · PECHS Block 2',
    rating: '5.0 ★',
    date: 'Verified Google Review',
    quote:
      'Main ne apni barat ke liye Zakia Rukia Tariq Road choose kiya tha and I am extremely satisfied! Makeup bilkul natural aur radiant tha, base sari raat fresh rahi. Best bridal salon in PECHS!',
  },
  {
    id: 'rev-2',
    category: 'Cooperative Staff',
    clientName: 'Hira Kamran',
    occasion: 'Wedding Season Booking · Tariq Road',
    rating: '5.0 ★',
    date: 'Verified Google Review',
    quote:
      'Staff ka behaviour nihayat respectful aur polite tha. Shadi ke season mein rush hone ke bawajood proper attention di aur waqt par ready kiya.',
  },
  {
    id: 'rev-3',
    category: 'Party Makeup',
    clientName: 'Mahnoor Tariq',
    occasion: 'Sister of the Bride · Clifton',
    rating: '5.0 ★',
    date: 'Verified Google Review',
    quote:
      "Booked party makeup for my sister's wedding and everyone kept asking where I got ready from! Eye makeup ki blending kamaal thi.",
  },
  {
    id: 'rev-4',
    category: 'Soft Glow Look',
    clientName: 'Sana Farooq',
    occasion: 'Nikah & Reception Glam · Bahadurabad',
    rating: '5.0 ★',
    date: 'Verified Google Review',
    quote:
      'Mujhe subtle aur glowy look chahiye tha aur inhone exactly waisa hi kiya. Skin bilkul breathable aur lightweight lag rahi thi.',
  },
  {
    id: 'rev-5',
    category: 'Hair & Dupatta Setting',
    clientName: 'Zainab Waqar',
    occasion: 'Walima Bridal Client · SMCHS',
    rating: '5.0 ★',
    date: 'Verified Google Review',
    quote:
      'Makeup ke sath sath hair styling aur dupatta setting outstanding thi! Function ke end tak hair setting perfect rahi.',
  },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'Royal Champagne & Rose-Gold Barat Bride',
    category: 'Bridal',
    subtitle: 'HD Glass-Skin Base · Hand-Blended Bronze Cut Crease · Double Dupatta Draping',
    artistNote:
      'Crafted with waterproof HD micro-pigments and individual silk lash clusters to stay weightless through 12+ hours of Barat photography.',
    duration: '3.5 Hours Session',
    image: IMAGES.bridalPortrait,
    aspect: 'tall',
    serviceId: 'bridal-barat-signature',
  },
  {
    id: 'lb-2',
    title: 'Luminous Silk Waves & Evening Party Glam',
    category: 'Party Looks',
    subtitle: 'Soft Smoked Wing · Satin Nude Lip · Brushed Hollywood Waves',
    artistNote:
      'Balanced warm-toned contour with feathery brows and glossy waves that hold bounce in Karachi evening humidity.',
    duration: '75 Mins Session',
    image: IMAGES.partyHairBalayage,
    aspect: 'standard',
    serviceId: 'party-hd-glam',
  },
  {
    id: 'lb-3',
    title: 'PECHS Block 2 Flagship Sanctuary & Vanity Lounge',
    category: 'Salon Tour',
    subtitle: 'Arched Brass Backlit Mirrors · Travertine Suites · Women-Only Privacy',
    artistNote:
      'Our Tariq Road flagship is architecturally lit to 5000K daylight accuracy so your makeup tone looks identical indoors and outdoors.',
    duration: 'Bungalow 187/J, PECHS',
    image: IMAGES.heroSalon,
    aspect: 'wide',
    serviceId: 'bridal-barat-signature',
  },
  {
    id: 'lb-4',
    title: 'Dimensional Honey-Caramel French Balayage',
    category: 'Hair',
    subtitle: 'Ammonia-Free Lightening · Olaplex Bond Shield · Caviar Gloss',
    artistNote:
      'Custom hand-painted ribbons lifted safely in a single session without compromising curl elasticity or shine.',
    duration: '150 Mins Session',
    image: IMAGES.partyHairBalayage,
    aspect: 'tall',
    serviceId: 'hair-balayage-luxury',
  },
  {
    id: 'lb-5',
    title: 'Pre-Bridal Platinum Hydra-Glow & Cryo Ritual',
    category: 'Skincare',
    subtitle: 'Vortex Pore Refinement · Janssen Vitamin C · Ice-Globe Lymphatic Lift',
    artistNote:
      'Recommended 72 hours prior to Nikah or Barat for zero-texture foundation adherence and natural cheek luminosity.',
    duration: '75 Mins Session',
    image: IMAGES.hydraGlowFacial,
    aspect: 'standard',
    serviceId: 'skin-hydra-platinum',
  },
  {
    id: 'lb-6',
    title: 'Pearl-Rose Bridal Gel Manicure & Cuticle Couture',
    category: 'Party Looks',
    subtitle: 'Russian E-File Cuticle Prep · Sheer Milky Rose Builder Gel',
    artistNote:
      'Delicate glazed pearl finish curated for close-up ring exchange and mehndi photography.',
    duration: '60 Mins Session',
    image: IMAGES.nailArtManicure,
    aspect: 'standard',
    serviceId: 'nails-gel-couture',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'how-to-prep-your-skin-3-months-before-your-wedding-day',
    title: 'How to Prep Your Skin 3 Months Before Your Wedding Day',
    tag: 'Bridal Skincare',
    readTime: '5 Min Read',
    publishedDate: 'October 18, 2026',
    author: 'Senior Aesthetician — Zakia Rukia Tariq Road',
    excerpt:
      'The secret to a breathable, non-cakey bridal base begins 90 days before the wedding. Discover our month-by-month clinical facial schedule tailored for Karachi brides.',
    image: IMAGES.hydraGlowFacial,
    keyTakeaways: [
      'Start barrier repair and deep pore extractions 12 weeks out—never experiment with harsh acids in the final 10 days.',
      'Schedule monthly Platinum HydraFacials coupled with Janssen Vitamin C infusions to lift stubborn sun tan.',
      'Book your final soothing cryo-oxygen glow facial 3 to 4 days before your Nikah or Barat.',
    ],
    sections: [
      {
        heading: 'Month 1 (90 Days Out): Barrier Reset & Deep Decongestion',
        body: 'Karachi humidity and urban dust frequently cause closed comedones along the forehead and jawline. Even the finest HD foundation cannot hide textual bumps if the skin barrier is dehydrated. Three months before your event, begin with a customized Platinum HydraFacial at our PECHS Block 2 clinic to gently vacuum congested pores while saturating the epidermis with hyaluronic acid.',
      },
      {
        heading: 'Month 2 (60 Days Out): Targeted Brightening & Neck Care',
        body: 'Many brides focus exclusively on the face while neglecting the neck, collarbone, and hands. Sixty days prior is the ideal window for Janssen Cosmeceutical Brightening protocols and gentle enzymatic polishing across the face and décolletage so your bridal blouse and jewelry sit against uniform, luminous skin.',
      },
      {
        heading: 'Final Week (3–4 Days Out): Calm, Hydrate & Lock In Glow',
        body: 'Avoid introducing any unfamiliar retinoids or aggressive peels during your wedding week. Visit Zakia Rukia Salon 72 hours before your Barat for our signature Cryo-Hydro Glow ritual and Rica sensitive waxing—leaving your skin calm, bouncy, and primed for a 14-hour crease-free bridal base.',
      },
    ],
  },
  {
    id: 'blog-2',
    slug: 'hd-vs-traditional-bridal-makeup-which-one-suits-your-event',
    title: 'HD vs Traditional Bridal Makeup: Which One Suits Your Event?',
    tag: 'Makeup Guide',
    readTime: '4 Min Read',
    publishedDate: 'October 29, 2026',
    author: 'Lead Bridal Artist — Zakia Rukia Salon',
    excerpt:
      'From 4K wedding cinematography to intimate daylight Nikah portraits, understand how light-diffusing HD pigments compare to classic full-coverage bridal bases.',
    image: IMAGES.bridalPortrait,
    keyTakeaways: [
      'HD Makeup uses light-scattering silicone and mineral micro-pigments that look invisible on 4K lenses and in close-up conversations.',
      'Traditional bridal bases offer heavier opaque coverage but require careful powder control to avoid flashback.',
      'For humid outdoor venues or summer weddings in Karachi, hybrid HD-waterproof layering delivers the highest longevity.',
    ],
    sections: [
      {
        heading: 'Why Modern Wedding Photography Demands Micro-Blended Skin',
        body: 'High-resolution DSLR and mirrorless cameras capture every millimeter of skin texture. Traditional heavy pancake or thick cream foundations can settle into smile lines after two hours under stage lights. Our Signature HD Bridal technique layers ultra-fine, light-diffusing pigments only where needed, allowing your skin to look like real, radiant skin.',
      },
      {
        heading: 'Choosing the Right Finish for Nikah, Barat, and Walima',
        body: 'For a daytime Nikah or Mayun, we recommend our Soft-Glow Dewy HD finish with cream blush and feathered brows. For a grand Barat with rich crimson or gold couture, our Senior Artists build a dimensional velvet-matte HD base that resists tears, warmth, and hugs while keeping the cheekbones luminous.',
      },
      {
        heading: 'The Zakia Rukia Undertone Promise',
        body: 'A common fear among Pakistani brides is makeup turning ashy or grey after an hour. At Zakia Rukia Tariq Road, we custom-mix warm golden, olive, and neutral color correctors prior to foundation so your complexion remains true-to-tone from your bridal entry until rukhsati.',
      },
    ],
  },
  {
    id: 'blog-3',
    slug: 'post-keratin-hair-care-top-5-mistakes-to-avoid',
    title: 'Post-Keratin Hair Care: Top 5 Mistakes to Avoid',
    tag: 'Hair Care',
    readTime: '6 Min Read',
    publishedDate: 'November 2, 2026',
    author: 'Senior Hair Director — Zakia Rukia Salon',
    excerpt:
      'Invested in Brazilian Keratin or Hair Botox? Avoid these five common wash and styling habits to extend your mirror-like shine from 8 weeks to 5+ months.',
    image: IMAGES.partyHairBalayage,
    keyTakeaways: [
      'Switch immediately to a sodium-chloride-free and sulfate-free shampoo to prevent stripping the keratin protein seal.',
      'Avoid tying tight elastic ponytails, claw clips, or tucking hair behind ears during the first 72 hours.',
      'Use a silk pillowcase and apply lightweight argan serum on damp ends before blow-drying.',
    ],
    sections: [
      {
        heading: 'Mistake 1 & 2: Using Regular Sulfate Shampoos & Hard Water Rinse',
        body: 'Sulfates (SLS/SLES) and high-salt tap water act like detergents that pry open the hair cuticle and wash away infused keratin proteins within weeks. Always cleanse with a pH-balanced, sulfate-free salon shampoo and finish with a cool-water rinse to keep the cuticle sealed.',
      },
      {
        heading: 'Mistake 3 & 4: Creasing Hair Early & Skipping Heat Activation',
        body: 'For the first 72 hours post-treatment, the keratin bond is still curing. Pinning hair with metallic clips or sleeping on wet strands can leave permanent kinks. Furthermore, keratin is thermo-active—a quick 5-minute warm blow-dry after washing re-aligns the protein shield for glass-like smoothness.',
      },
      {
        heading: 'Mistake 5: Overlapping Box Dye Over Treated Strands',
        body: 'Box dyes contain high-volume metallic salts and ammonia that shatter freshly smoothed cuticles. Whenever you want root touch-ups or caramel balayage, consult our Tariq Road color specialists for ammonia-free glossing.',
      },
    ],
  },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: 'branch-tariq-road',
    name: 'Tariq Road / PECHS Branch (Flagship)',
    badge: 'Flagship Sanctuary · Women-Owned',
    rating: '4.7 ★',
    reviewsCount: '434 Google Reviews',
    address:
      'Bungalow 187/J, Near Allah Wali Chowrangi, Near Tariq Road, Main Shahrah-e-Quaideen Road, Block 2 P.E.C.H.S., Karachi',
    plusCode: 'V365+VH PECHS, Karachi',
    phone: '+92 330 3450222',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    isFlagship: true,
    specialties: [
      'Private Bridal Dressing Suites',
      'Clinical Hydra-Glow Medi-Facials',
      'French Balayage & Hair Botox Studio',
      'Valet-Friendly Bungalow Access',
    ],
    mapUrl: 'https://maps.google.com/?cid=13108253165261492081',
  },
  {
    id: 'branch-north',
    name: 'North Nazimabad Branch',
    badge: 'North Karachi Heritage Hub',
    rating: '4.8 ★',
    reviewsCount: '4,878+ Google Reviews',
    address: 'Block H, North Nazimabad, Near Five Star Chowrangi, Karachi, Pakistan',
    phone: '+92 330 3450222',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    specialties: [
      'High-Capacity Bridal Lounge',
      'Signature Party & Engagement Glam',
      'Keratin & Rebonding Specialists',
    ],
    mapUrl: 'https://maps.google.com/?cid=13108253165261492081',
  },
  {
    id: 'branch-johar',
    name: 'Gulistan-e-Johar Branch',
    badge: 'East Karachi Luxury Lounge',
    rating: '4.7 ★',
    reviewsCount: '2,787+ Google Reviews',
    address: 'Main University Road / Block 15, Gulistan-e-Johar, Karachi, Pakistan',
    phone: '+92 330 3450222',
    hours: 'Mon – Sun: 11:00 AM – 8:30 PM',
    specialties: [
      'Bridal & Walima Makeovers',
      'Janssen & Hydra Skincare Bar',
      'Russian Manicure & Spa Grooming',
    ],
    mapUrl: 'https://maps.google.com/?cid=13108253165261492081',
  },
];

export const TIME_SLOTS = [
  '11:00 AM – 12:30 PM',
  '12:30 PM – 02:00 PM',
  '02:00 PM – 03:30 PM',
  '03:30 PM – 05:00 PM',
  '05:00 PM – 06:30 PM',
  '06:30 PM – 08:30 PM',
];
