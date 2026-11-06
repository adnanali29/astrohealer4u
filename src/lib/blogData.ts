export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  categoryColor: string;
  readTime: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  image: string;
  excerpt: string;
  tableOfContents: { id: string; title: string }[];
  content: {
    sectionId: string;
    heading: string;
    paragraphs: string[];
    callout?: {
      type: 'tip' | 'warning' | 'mantra' | 'ritual';
      title: string;
      text: string;
      sanskrit?: string;
    };
    list?: string[];
  }[];
  relatedProducts?: {
    id: string;
    name: string;
    price: number;
    originalPrice: number;
    image: string;
    tag: string;
    categoryId?: string;
  }[];
  faqs?: {
    q: string;
    a: string;
  }[];
}

export const BLOG_CATEGORIES = [
  { id: 'all', label: 'All Articles' },
  { id: 'crystals', label: 'Crystals & Healing' },
  { id: 'rudraksha', label: 'Rudraksha Science' },
  { id: 'kundli', label: 'Kundli & Planetary Doshas' },
  { id: 'remedies', label: 'Vedic Rituals & Remedies' },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'how-to-wear-pyrite-for-wealth-vedic-rules',
    title: 'How to Wear Pyrite for Wealth & Career Growth: Authentic Vedic Energization Rules',
    subtitle: 'Step-by-step consecration, correct wrist guidelines, auspicious horas, and precautions for the Fool’s Gold that acts as a Money Magnet.',
    category: 'crystals',
    categoryColor: 'bg-amber-100 text-amber-900 border-amber-300',
    readTime: '6 min read',
    publishedAt: 'February 24, 2026',
    author: {
      name: 'Garima Verma',
      role: 'Founder & Astro-Alchemist',
      avatar: 'https://i.ibb.co/WNLPvBzx/IMG-8762.png',
    },
    image: 'https://i.ibb.co/Xk39jK7d/raw-pyrite.webp',
    excerpt: 'Pyrite is celebrated across ancient traditions as the ultimate stone of financial willpower, masculine solar radiance, and auric shielding. Discover the strict Vedic activation rituals before wearing it.',
    tableOfContents: [
      { id: 'why-pyrite', title: 'Why Pyrite is Called the Dhan Akarshak' },
      { id: 'astrological-ruler', title: 'Planetary Rulers & Suitable Rashis' },
      { id: 'activation-ritual', title: 'Step-by-Step Home Energization Ritual' },
      { id: 'which-hand', title: 'Which Hand & Wrist Should You Wear It On?' },
      { id: 'mistakes-to-avoid', title: 'Critical Precautions & Common Mistakes' },
    ],
    content: [
      {
        sectionId: 'why-pyrite',
        heading: 'Why Pyrite is Called the Dhan Akarshak (Wealth Magnet)',
        paragraphs: [
          'Known mineralogically as Iron Disulfide, Pyrite possesses an exceptionally dense isometric crystal system that mirrors the radiant golden luminescence of pure gold. While 19th-century gold rush miners dubbed it "Fool’s Gold" because it fooled their chemical assays, ancient Vedic alchemists regarded it as a profound powerhouse of Solar (Surya) and Martian (Mangal) vitality.',
          'In crystal bio-energetics, Pyrite works primarily on the Manipura (Solar Plexus) Chakra. It dissipates feelings of financial inadequacy, removes hesitation in salary negotiations or business deals, and acts as an energetic brass fortress around your auric field, deflecting envy (Nazar) and monetary drain.',
        ],
        callout: {
          type: 'tip',
          title: 'Vedic Insight',
          text: 'Pyrite does not drop bags of cash out of thin air. Instead, it fires up your solar resolve, eliminates procrastination, and aligns your personal frequency with high-ticket commercial opportunities.',
        },
      },
      {
        sectionId: 'astrological-ruler',
        heading: 'Planetary Rulers & Rashis Aligned With Pyrite',
        paragraphs: [
          'Pyrite vibrates in resonant harmony with Surya (The Sun) and Mangal (Mars). It is extraordinarily auspicious for native Leos (Simha), Aries (Mesha), and Sagittarians (Dhanu), as well as individuals going through a Sun Mahadasha or Mars Antardasha.',
          'However, natives born with high combust Mars or excessive Pitta temperament should balance their Pyrite by pairing it with cooling Clear Quartz or Green Aventurine to prevent sudden bouts of agitation.',
        ],
        list: [
          'Sun (Surya): Bestows leadership, administrative power, and executive authority.',
          'Mars (Mangal): Injects stamina, fierce drive to execute ideas, and real estate victory.',
          'Manipura Chakra: Cleanses guilt around charging money and builds uncompromising self-worth.',
        ],
      },
      {
        sectionId: 'activation-ritual',
        heading: 'Step-by-Step Home Energization Ritual (Pran Pratishtha)',
        paragraphs: [
          'Wearing an un-consecrated crystal is like driving a high-performance sports car with zero fuel. To activate the innate piezoelectric properties of your Pyrite, perform this ritual on a Sunday morning during Surya Hora (within 1 hour after sunrise) or on Pushya Nakshatra.',
        ],
        callout: {
          type: 'ritual',
          title: 'Consecration Steps',
          text: '1. Cleanse gently using smoke from pure Sandalwood / Guggul dhoop (DO NOT soak in salt water!).\n2. Place the Pyrite on a raw copper or brass plate over fresh yellow cloth.\n3. Offer yellow flowers, a drop of pure saffron water, and light an organic cow ghee lamp.\n4. Chant the Maha Lakshmi Gayatri Mantra 108 times using a Rudraksha or Kamal Gatta mala.',
          sanskrit: 'ॐ श्रीं महालक्ष्म्यै नमः ॥ ॐ ह्रीं श्रीं क्लीं महालक्ष्मी नमः ॥',
        },
      },
      {
        sectionId: 'which-hand',
        heading: 'Which Hand & Wrist Should You Wear It On?',
        paragraphs: [
          'In Vedic Pranic science, the right hand is Pingala (Solar, Projective, Outgoing), while the left hand is Ida (Lunar, Receptive, Reflective).',
          'For Working Professionals, Entrepreneurs, and Sales Leaders: Wear your energized Pyrite bracelet on your RIGHT WRIST. This projects an aura of commanding confidence, authority, and attracts lucrative client contracts.',
          'For Investors, Traders, or Those Seeking to Receive Due Debts: Wear on your LEFT WRIST for 21 days during the waxing Moon (Shukla Paksha) to magnetize dormant incoming funds and wealth inheritance.',
        ],
      },
      {
        sectionId: 'mistakes-to-avoid',
        heading: 'Critical Precautions & What Never To Do',
        paragraphs: [
          'Because Pyrite is an iron-sulfide mineral, exposing it to tap water, ocean saltwater, or perfumed body lotions will induce oxidation, resulting in rust and corrosive sulfur acid fumes.',
          'Always recharge your Pyrite under the warm rays of the early morning rising Sun for 20 minutes, or rest it on a Selenite charging slab overnight during Purnima (Full Moon).',
        ],
        callout: {
          type: 'warning',
          title: 'Never Submerge in Water',
          text: 'Water dissolves natural iron sulfides. Cleanse your Pyrite only via dry Selenite slabs, brown rice beds, or herbal dhoop smoke.',
        },
      },
    ],
    relatedProducts: [
      {
        id: 'pyrite',
        name: 'Pyrite Raw Wealth Cluster',
        price: 899,
        originalPrice: 1499,
        image: 'https://i.ibb.co/Xk39jK7d/raw-pyrite.webp',
        tag: 'Bestseller',
        categoryId: 'pyrite',
      },
      {
        id: 'dhan-yog-bracelet',
        name: 'Dhan Yog Prosperity Bracelet',
        price: 1299,
        originalPrice: 1999,
        image: 'https://i.ibb.co/zTFrQrLn/dhan-yog-main.webp',
        tag: 'Consecrated',
        categoryId: 'dhan-yog-bracelet',
      },
    ],
    faqs: [
      {
        q: 'Can I wear Pyrite while sleeping?',
        a: 'We advise taking off Pyrite before sleeping. Its high-vibrational solar frequencies can cause overly vivid dreams or mild restlessness. Place it on your nightstand instead.',
      },
      {
        q: 'Can women wear Pyrite during their monthly cycle?',
        a: 'Yes, natural crystals have no biological taboos. However, if you feel heavy energetically, you may pause wearing it for 3 days and resume afterwards.',
      },
    ],
  },
  {
    id: 'post-2',
    slug: '7-mukhi-rudraksha-benefits-goddess-lakshmi-shani',
    title: '7 Mukhi Rudraksha Benefits: Blessings of Goddess Mahalaxmi & Relief from Shani Sade Sati',
    subtitle: 'Unlocking the seven natural clefts ruled by Sapta Matrikas and Kamadeva to dissolve chronic debt and stagnant career blockages.',
    category: 'rudraksha',
    categoryColor: 'bg-rose-100 text-rose-900 border-rose-300',
    readTime: '7 min read',
    publishedAt: 'February 21, 2026',
    author: {
      name: 'Pandit Amit Verma',
      role: 'Senior Vedic Astrologer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256',
    },
    image: 'https://i.ibb.co/s9mf9BLM/5-rufrash.jpg',
    excerpt: 'Described in the Shiva Purana as the beloved bead of Goddess Mahalakshmi, the 7 Mukhi Rudraksha is the most potent spiritual antidote for sudden financial collapse, recurring business losses, and Saturn’s malefic gaze.',
    tableOfContents: [
      { id: 'spiritual-significance', title: 'The Sacred Science of Seven Facets' },
      { id: 'neutralizing-shani', title: 'Neutralizing Shani Sade Sati & Dhaiya' },
      { id: 'who-should-wear', title: 'Who Should Wear 7 Mukhi Rudraksha?' },
      { id: 'wearing-protocol', title: 'Vedic Wearing Protocol & Beej Mantra' },
      { id: 'authenticity-check', title: 'Authentic Nepali vs Synthetic Fakes' },
    ],
    content: [
      {
        sectionId: 'spiritual-significance',
        heading: 'The Sacred Science of Seven Facets (Sapta Mukhi)',
        paragraphs: [
          'According to ancient texts including the Nirnayasindhu and Padma Purana, the Seven Mukhi Rudraksha is governed by Goddess Mahalaxmi (the goddess of fortune and royal luxury) and blessed by the Seven Great Sages (Sapta Rishis). It holds the mystic power of Kamadeva, opening the doors of charm, social magnetism, and financial honor.',
          'Individuals who have experienced sudden business liquidation, crippling familial debts, or unexplained financial bottlenecks find exceptional solace within 45 to 90 days of consistently donning an energized 7 Mukhi bead.',
        ],
        callout: {
          type: 'mantra',
          title: 'Sacred Beej Mantra',
          text: 'Chant this sacred mantra 108 times while holding the bead in your right fist facing East:',
          sanskrit: 'ॐ ह्रीं नमः ॥ ॐ हुं नमः ॥',
        },
      },
      {
        sectionId: 'neutralizing-shani',
        heading: 'Neutralizing Shani Sade Sati & Kantaka Shani',
        paragraphs: [
          'While the 7 Mukhi bead is presided over by Goddess Lakshmi, its astrological ruler is Planet Saturn (Shani Bhagwan). In Vedic Jyotish, Saturn represents patience, karmic audits, bone marrow, and hard labor. When afflicted, Saturn generates insurmountable lethargy, chronic bone or muscle pain, and prolonged litigation.',
          'Wearing the 7 Mukhi Rudraksha pacifies Saturn’s disciplinary wrath without neutralizing his constructive karmic gifts. It shields students, business founders, and corporate executives undergoing Sade Sati or Small Panoti (Dhaiya).',
        ],
      },
      {
        sectionId: 'who-should-wear',
        heading: 'Who Specifically Should Wear This Bead?',
        paragraphs: [
          'This bead is universally beneficial for all 12 Lagna (Ascendants) because it does not carry the volatile side-effects associated with intense natural blue sapphires (Neelam).',
        ],
        list: [
          'Business founders burdened with past capital debts or blocked client receivables.',
          'Individuals undergoing the 7.5-year transit of Shani Sade Sati.',
          'Professionals suffering from chronic backache, sciatica, or joint stiffness.',
          'Couples looking to overcome lingering poverty consciousness and emotional isolation.',
        ],
      },
      {
        sectionId: 'wearing-protocol',
        heading: 'Vedic Wearing Protocol & Maintenance',
        paragraphs: [
          'The ideal day to wear your consecrated 7 Mukhi Rudraksha is Monday or Saturday morning after taking a purifying bath. The bead should be strung either in pure silver, gold, or a durable red/black silk thread.',
          'Condition your bead once every 2 to 3 months by dipping it gently in pure desi cow ghee for 24 hours, followed by soaking in raw cow milk for 2 hours, and then brushing it lightly with warm mustard or almond oil.',
        ],
        callout: {
          type: 'tip',
          title: 'Conditioning Rule',
          text: 'Never use synthetic mineral oils or petroleum products on sacred seeds. Natural Rudraksha thrives on plant oils like Sandalwood, Sesame, or Mustard oil.',
        },
      },
    ],
    relatedProducts: [
      {
        id: 'rudraksha-collection',
        name: 'Vedic Consecrated Rudraksha Mala',
        price: 1199,
        originalPrice: 1999,
        image: 'https://i.ibb.co/s9mf9BLM/5-rufrash.jpg',
        tag: 'Certified Authentic',
        categoryId: 'rudraksha-collection',
      },
    ],
  },
  {
    id: 'post-3',
    slug: 'best-crystal-for-anxiety-overthinking-sleep',
    title: 'Which Crystal is Best for Anxiety, Overthinking & Peaceful Sleep?',
    subtitle: 'A neuro-energetic and Vedic breakdown of Amethyst, Howlite, and Selenite to cool down racing thoughts and nocturnal panic.',
    category: 'crystals',
    categoryColor: 'bg-purple-100 text-purple-900 border-purple-300',
    readTime: '5 min read',
    publishedAt: 'February 18, 2026',
    author: {
      name: 'Garima Verma',
      role: 'Founder & Astro-Alchemist',
      avatar: 'https://i.ibb.co/WNLPvBzx/IMG-8762.png',
    },
    image: 'https://i.ibb.co/V8NvGq5/Amethyst-Collection-Raw.webp',
    excerpt: 'Overthinking is not merely a psychological quirk—in Vedic astrology, it is the direct manifestation of an afflicted Moon (Chandra) under the illusory smoke of Rahu. Discover the top 3 calming stones to restore deep nervous system peace.',
    tableOfContents: [
      { id: 'chandra-rahu', title: 'The Astrological Root of Anxiety & Panic' },
      { id: 'amethyst-magic', title: 'Amethyst: The Violet Flame of Mental Stillness' },
      { id: 'howlite-cooling', title: 'Howlite: Extinguishing Volcanic Overthinking' },
      { id: 'bedside-grid', title: 'Setting Up an Auspicious Bedroom Sleep Grid' },
      { id: 'crystals-to-avoid', title: 'Crystals You Must NEVER Keep Near Your Bed' },
    ],
    content: [
      {
        sectionId: 'chandra-rahu',
        heading: 'The Astrological Root of Anxiety: Chandra & Rahu',
        paragraphs: [
          'In ancient Parashara Jyotish, the Moon (Chandra) is the Karaka (significator) of the Mind (Manas) and sensory serenity. When natal Moon is placed in the 6th, 8th, or 12th house, or conjunct Rahu/Ketu (forming Chandra Grahan Dosha), the subconscious mind becomes hyper-vigilant.',
          'You find yourself replaying conversations from 5 years ago at 2:00 AM, experiencing sudden heart palpitations, or worrying endlessly about worst-case scenarios that never actually occur.',
        ],
      },
      {
        sectionId: 'amethyst-magic',
        heading: 'Amethyst: The Violet Flame of Mental Stillness',
        paragraphs: [
          'Amethyst is rich in iron trace elements irradiated deep beneath the earth, giving it a profound violet wavelength that resonates directly with the Ajna (Third Eye) and Sahasrara (Crown) chakras.',
          'It gently decelerates beta brainwaves (hyperactive survival mode) into alpha and theta brainwaves (relaxed presence and regenerative rest). Wearing an authentic Amethyst bracelet on your left wrist absorbs tension before it triggers adrenaline spikes.',
        ],
        callout: {
          type: 'tip',
          title: 'Nightly Sleep Hack',
          text: 'Place a raw, untreated Amethyst cluster on your bedside table at eye level. Before lying down, gaze into its deep violet caverns for 60 seconds while taking 4 deep belly breaths.',
        },
      },
      {
        sectionId: 'howlite-cooling',
        heading: 'Howlite: Extinguishing Volcanic Anger & Insomnia',
        paragraphs: [
          'With its chalk-white calcium borosilicate composition and webbed charcoal veins, Howlite acts like an energetic fire extinguisher for the nervous system.',
          'It is the definitive remedy for individuals suffering from insomnia caused by an overactive analytical mind or unresolved daytime frustration. It absorbs psychic heat and promotes soft, dreamless, restorative sleep.',
        ],
      },
      {
        sectionId: 'crystals-to-avoid',
        heading: 'Warning: Crystals You Must Never Keep Near Your Pillow',
        paragraphs: [
          'A frequent error made by crystal enthusiasts is keeping their entire jewelry box or collection directly next to their head on the nightstand.',
          'High-energy, fiery, and motivational stones such as Carnelian, Red Jasper, Pyrite, and Sunstone vibrate with aggressive solar/martian stamina. Keeping them near your pillow creates energetic restlessness, tossing and turning, or intense anxiety nightmares.',
        ],
        callout: {
          type: 'warning',
          title: 'Crystals to Keep Out of the Bedroom',
          text: 'Keep Pyrite, Carnelian, Tiger Eye, and Moldavite outside your sleeping sanctuary. Reserve your bedroom strictly for Amethyst, Rose Quartz, Howlite, and Selenite.',
        },
      },
    ],
    relatedProducts: [
      {
        id: 'anxiety-bracelet',
        name: 'Tranquil Mind Anxiety Bracelet',
        price: 999,
        originalPrice: 1599,
        image: 'https://i.ibb.co/PZvfBy0Y/anxitey-main.webp',
        tag: 'Deep Sleep',
        categoryId: 'anxiety-bracelet',
      },
      {
        id: 'amethyst',
        name: 'Raw Amethyst Geode Cluster',
        price: 899,
        originalPrice: 1499,
        image: 'https://i.ibb.co/V8NvGq5/Amethyst-Collection-Raw.webp',
        tag: 'Calming',
        categoryId: 'amethyst',
      },
    ],
  },
  {
    id: 'post-4',
    slug: 'understanding-shani-sade-sati-remedies-myths',
    title: 'Understanding Shani Sade Sati & Dhaiya: Myths, Facts & Practical Vedic Remedies',
    subtitle: 'Why the 7.5-year transit of Lord Saturn is a cosmic chisel of mastery rather than a curse, and how to navigate each phase successfully.',
    category: 'kundli',
    categoryColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    readTime: '8 min read',
    publishedAt: 'February 14, 2026',
    author: {
      name: 'Pandit Amit Verma',
      role: 'Senior Vedic Astrologer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256',
    },
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Few words in Indian households trigger as much terror as "Sade Sati". Yet, historical analysis proves that great leaders, titans of industry, and spiritual masters achieved their greatest achievements during Saturn transits.',
    tableOfContents: [
      { id: 'what-is-sade-sati', title: 'What Exactly is Shani Sade Sati?' },
      { id: 'three-phases', title: 'The Three Distinct 2.5-Year Phases' },
      { id: 'myths-vs-reality', title: 'Common Myths vs Scriptural Reality' },
      { id: 'authentic-remedies', title: 'Time-Tested, Non-Fear Vedic Remedies' },
    ],
    content: [
      {
        sectionId: 'what-is-sade-sati',
        heading: 'What Exactly is Shani Sade Sati?',
        paragraphs: [
          'In Vedic astronomy, Saturn (Shani) takes approximately 29.5 years to transit the entire 360-degree zodiac, spending roughly 2.5 years in each of the twelve signs (Rashis).',
          'Sade Sati (literally "Seven and a Half") commences when Saturn enters the 12th sign from your Natal Moon (Janma Rashi), continues as Saturn transits directly over your Moon sign, and concludes when Saturn exits the 2nd sign from your Moon.',
        ],
      },
      {
        sectionId: 'three-phases',
        heading: 'The Three Distinct 2.5-Year Phases',
        paragraphs: [
          'Phase 1: The Rising Phase (12th from Moon). Focuses on mental recalibration, expenditure, foreign relocation, and severance of artificial friendships.',
          'Phase 2: The Peak Phase (Over Natal Moon). Directly audits emotional maturity, health of self and mother, marital patience, and personal identity.',
          'Phase 3: The Setting Phase (2nd from Moon). Restructures family finances, speech patterns, culinary habits, and rewards honest hard work.',
        ],
      },
      {
        sectionId: 'authentic-remedies',
        heading: 'Time-Tested, Non-Fear Vedic Remedies',
        paragraphs: [
          'Never indulge in fear-based rituals that cost lakhs of rupees. Saturn responds to character, humility, discipline, and charity to the underprivileged.',
        ],
        list: [
          'Feed street dogs or crows with mustard oil smeared roti every Saturday afternoon.',
          'Light an iron lamp with pure mustard oil under a Peepal tree after sunset on Saturdays.',
          'Recite Hanuman Chalisa or Dasharatha Shani Stotram with devotion.',
          'Wear an energized 7 Mukhi Rudraksha or Black Obsidian talisman to deflect heavy psychic weight.',
        ],
        callout: {
          type: 'mantra',
          title: 'Dasharatha Shani Stotram Beej Mantra',
          text: 'Chant this ancient verse composed by King Dasharatha to soothe Saturnian karmic friction:',
          sanskrit: 'ॐ शं शनैश्चराय नमः ॥ ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः ॥',
        },
      },
    ],
    relatedProducts: [
      {
        id: 'black-obsidian',
        name: 'Black Obsidian Protection Talisman',
        price: 799,
        originalPrice: 1299,
        image: 'https://i.ibb.co/ZpvRfpGz/Black-Obsidian-raw.webp',
        tag: 'Saturn Shield',
        categoryId: 'black-obsidian',
      },
    ],
  },
  {
    id: 'post-5',
    slug: 'how-to-cleanse-recharge-crystals-home-guide',
    title: 'How to Cleanse, Recharge & Consecrate Your Healing Crystals at Home',
    subtitle: 'The 4 sacred elements of crystal hygiene: Full Moon charging, herbal smudging, Selenite plates, and the water-soluble stones to never submerge.',
    category: 'remedies',
    categoryColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    readTime: '6 min read',
    publishedAt: 'February 10, 2026',
    author: {
      name: 'Garima Verma',
      role: 'Founder & Astro-Alchemist',
      avatar: 'https://i.ibb.co/WNLPvBzx/IMG-8762.png',
    },
    image: 'https://i.ibb.co/nVt8g4P/Selenite-Collection-Raw.webp',
    excerpt: 'Just as your smartphone needs regular charging and app cache clearing, your natural healing crystals accumulate stagnant environmental static, emotional residue, and heavy vibrations. Here is the definitive home protocol.',
    tableOfContents: [
      { id: 'why-cleanse', title: 'Why Crystal Cleansing is Essential' },
      { id: 'four-methods', title: 'The 4 Authentic Cleansing Methods' },
      { id: 'water-warning', title: 'The "Never Water" Soluble List' },
      { id: 'sankalpa', title: 'Setting a Focused Sankalpa (Intention)' },
    ],
    content: [
      {
        sectionId: 'why-cleanse',
        heading: 'Why Crystal Cleansing is Essential',
        paragraphs: [
          'Crystals are piezoelectric oscillators. Their lattice structures vibrate at precise molecular frequencies, absorbing, transmuting, and radiating bio-photons.',
          'When you wear a crystal bracelet while attending a funeral, walking through a crowded hospital, or navigating intense marital strife, the crystal acts as a sponge. If never cleansed, its crystalline lattice becomes energetically congested, leading to dullness or sudden physical breakage.',
        ],
      },
      {
        sectionId: 'four-methods',
        heading: 'The 4 Sacred Cleansing Methods',
        paragraphs: [
          '1. The Full Moon (Purnima) Moonlight Bath: Place your crystals on a clean brass or wooden tray near a window or outdoors under the moonlight for 4 to 8 hours. Moonlight carries gentle, cool Soma energy that cleanses without fading color.',
          '2. Natural Selenite Charging Slabs: Selenite is one of the only minerals on Earth that never retains negative energy and actively purges other crystals in contact with it within 4 to 6 hours.',
          '3. Herbal Smudging: Pass your crystals through the dense smoke of pure white sage, loban, camphor, or Himalayan cedarwood (Devdar).',
          '4. Himalayan Pink Salt Bed: Place your hard crystals (Quartz, Jasper, Agate) on dry Himalayan salt crystals for 3 hours.',
        ],
      },
      {
        sectionId: 'water-warning',
        heading: 'Critical Warning: Crystals You Must NEVER Submerge in Water',
        paragraphs: [
          'Many minerals have low Mohs hardness or contain chemical compounds that dissolve, rust, or release toxic heavy metals when exposed to water.',
        ],
        list: [
          'Selenite (Gypsum): Dissolves and loses its lustrous fibrous structure in water.',
          'Pyrite: Oxidizes into iron oxide and toxic sulfur residues.',
          'Malachite: Contains high copper content; can release hazardous fumes in warm water.',
          'Lapis Lazuli: Highly porous stone with calcite inclusions that disintegrate in water.',
        ],
        callout: {
          type: 'warning',
          title: 'The Mohs Hardness Rule',
          text: 'As a rule of thumb, any mineral with a Mohs hardness under 5 should never be soaked in water. Use Selenite plates or Full Moon light instead.',
        },
      },
      {
        sectionId: 'sankalpa',
        heading: 'Setting Your Sankalpa (Intention)',
        paragraphs: [
          'Once your stone is cleansed and recharged, hold it between both palms in Anjali Mudra close to your heart center. Close your eyes, take 3 slow breaths, and articulate your specific intent with clarity: "I dedicate this consecrated stone to attract clarity, honorable wealth, and calm discernment into my daily work."',
        ],
      },
    ],
    relatedProducts: [
      {
        id: 'selenite',
        name: 'Pure Selenite Charging Wand & Plate',
        price: 499,
        originalPrice: 899,
        image: 'https://i.ibb.co/nVt8g4P/Selenite-Collection-Raw.webp',
        tag: 'Cleansing Tool',
        categoryId: 'selenite',
      },
    ],
  },
];

