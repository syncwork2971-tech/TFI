// lib/site.config.ts
// ⚠️  ALL PRICES ARE IN PAISE (₹1 = 100 paise)

// ────────────────────────────────────────────────────────────────────────────
// 🔧  MAINTENANCE MODE CONFIGURATION — set `enabled: true` to turn on maintenance mode
// ────────────────────────────────────────────────────────────────────────────
export const maintenanceConfig = {
  enabled: false, // Toggle to true to lock the site, or false to unlock
  message: "We are currently carrying out system upgrades to improve our platform. Trend Fusion India will be back online shortly. Thank you for your patience!",
};

// ────────────────────────────────────────────────────────────────────────────
// 🎬  REGISTRATIONS TICKER — set `enabled: false` to hide the top strip
// ────────────────────────────────────────────────────────────────────────────
export const tickerConfig = {
  enabled: true,          // ← flip to false to remove the top ticker bar
  messages: [
    '🔥 Registrations are LIVE — Secure your spot today!',
    '🏆 Miss TFI | Mr. TFI | Mrs. TFI — All categories open!',
    '⭐ TFI Junior — India\'s biggest kids fashion show is HERE!',
    '🎤 Dance Emperor & Rap Emperor — Register before seats fill up!',
    '💼 Business Excellence Awards — Nominations now open!',
    '📍 Auditions in Hyderabad, Mumbai, Delhi, Goa, Bangalore & Kolkata!',
    '🚀 Limited seats available — Register NOW at trendfusionindia.com',
  ],
};

export const siteConfig = {

  contact: {
    phone: '+91 7095401085',
    whatsappNumber: '917095401085',
    email: 'info@trendfusionindia.com',
    address: 'Flat no 21, 1st floor, B block, Rock Roof Apartment, Banjara Hills, Hyderabad 500034',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.970437994333!2d78.42689331078951!3d17.413206283409536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97002b31915b%3A0xbcba844926f01145!2sTREND%20FUSION%20INDIA%20(TFI)!5e0!3m2!1sen!2sin!4v1774247177234!5m2!1sen!2sin',
  },

  categories: [
    {
      slug: 'miss-tfi',
      title: 'Miss Trend Fusion India',
      tagline: '#Miss TFI',
      shortDesc: 'The ultimate platform for young women to showcase confidence and style.',
      description: 'Miss Trend Fusion India is the most coveted title for women who embody grace, confidence, and style. This category provides a national stage to showcase personality, poise, and fashion sense to judges, brands, and audiences across India.',
      image: '/images/TFI_MissTFI.webp',
      price: 300000,
      ageGroup: '18–35 years',
      eligibility: 'Female participants between 18 and 35 years',
      gender: 'Female',
      extraFields: [],
      order: 1,
      active: true,
      gallery: [
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272116/VR_08276_gucahr.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271946/VR_08375_ombptv.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271937/VR_08374_tcer1r.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271904/VR_08386_b3s3jo.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271893/VR_08362_ba8kzh.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271882/VR_08278_bhb69m.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272086/VR_08274_lsa4gu.webp',
      ],
    },
    {
      slug: 'mr-tfi',
      title: 'Mr. Trend Fusion India',
      tagline: '#Mr. TFI',
      shortDesc: 'The ultimate platform for men to showcase confidence, personality and style.',
      description: 'Mr. Trend Fusion India is the flagship title for men who lead with confidence, style, and presence. Compete on a national stage and get discovered by brands, media, and talent agencies across India.',
      image: '/images/TFI_MrTFI.webp',
      price: 300000,
      ageGroup: '18–35 years',
      eligibility: 'Male participants between 18 and 35 years',
      gender: 'Male',
      extraFields: [],
      order: 2,
      active: true,
      gallery: [
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271690/VR_08416_ezljf5.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271809/VR_08450_fvtie2.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271648/VR_08408_gaj7wx.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271645/VR_08415_p6mzx2.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271610/VR_08413_fc2cxw.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271971/VR_08403_kmfcu8.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271715/VR_08460_o8x5rq.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271712/VR_08467_xqyn7e.webp',
      ],
    },
    {
      slug: 'mrs-tfi',
      title: 'Mrs. Trend Fusion India',
      tagline: '#Mrs. TFI',
      shortDesc: 'A stage for married women to shine with elegance and poise.',
      description: 'Mrs. Trend Fusion India celebrates the strength, elegance, and personality of married women. This category gives married women a powerful national platform to showcase their confidence and style.',
      image: '/images/TFI_MrsTFI.webp',
      price: 300000,
      ageGroup: '25–45 years',
      eligibility: 'Married female participants',
      gender: 'Female',
      extraFields: [],
      order: 3,
      active: true,
      gallery: [
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272047/VR_08226_tpphc4.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272013/VR_08242_jlfm79.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271967/VR_08238_qufiuf.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271973/VR_08240_adbnbz.webp',
      ],
    },
    {
      slug: 'best-physique',
      title: 'Best Physique',
      tagline: '#Best Physique',
      shortDesc: 'Fitness competition celebrating the best physique across India.',
      description: 'The Best Physique competition celebrates discipline, dedication, and physical excellence. Compete on a national stage and showcase the result of your hard work and commitment to fitness.',
      image: '/images/TFI_BestPhysique.webp',
      price: 300000,
      ageGroup: '18–45 years',
      eligibility: 'All genders welcome',
      gender: 'Any',
      extraFields: ['weight'],
      order: 4,
      active: true,
      gallery: [
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271868/VR_08532_txvcag.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271857/VR_08535_wypnqb.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271831/VR_08533_ccrkov.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271807/VR_08534_dwxrf7.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271751/VR_08537_zrxb8o.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271705/VR_08539_nu5e6r.webp',
      ],
    },
    {
      slug: 'tfi-junior',
      title: 'TFI Junior',
      tagline: '#TFI Junior',
      shortDesc: "India's biggest kids fashion show — a stage for future stars.",
      description: "TFI Junior is India's most exciting kids fashion platform. Children between 3 and 16 years get a professional runway experience, building confidence and creating memories that last a lifetime.",
      image: '/images/TFI_Junior.webp',
      price: 300000,
      ageGroup: '3–16 years',
      eligibility: 'Children between 3 and 16 years',
      gender: 'Any',
      extraFields: ['guardianName', 'kidsAge'],
      order: 5,
      active: true,
      gallery: [
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272152/VR_08211_chjmwm.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272223/VR_08217_mt0oea.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272085/VR_08200_iarm7k.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272142/VR_08205_kvgowm.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272090/VR_08201_nzglp3.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272126/VR_08203_r3ajkr.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272114/VR_08202_kjsvc0.webp',
      ],
    },
    {
      slug: 'dance-emperor',
      title: 'Dance Emperor',
      tagline: '#Dance Emperor',
      shortDesc: 'Showcase your dance skills across all styles on a national stage.',
      description: 'Dance Emperor is the platform for India\'s most talented dancers. All dance styles welcome — Bollywood, Hip-Hop, Classical, Contemporary, Freestyle. Show India what you\'ve got.',
      image: '/images/TFI_Dance.webp',
      price: 100000,
      ageGroup: 'All ages',
      eligibility: 'Open to all — all dance styles welcome',
      gender: 'Any',
      extraFields: [],
      order: 6,
      active: true,
      gallery: [
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272116/VR_08276_gucahr.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271882/VR_08278_bhb69m.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775272086/VR_08274_lsa4gu.webp',
      ],
    },
    {
      slug: 'rap-emperor',
      title: 'Rap Emperor',
      tagline: '#Rap Emperor',
      shortDesc: "India's biggest Hip-Hop rap competition platform.",
      description: "Rap Emperor is the stage India's underground and mainstream rap artists have been waiting for. Battle, freestyle, perform — prove your lyrical dominance on the biggest Hip-Hop platform in India.",
      image: '/images/TFI_Rap.webp',
      price: 100000,
      ageGroup: 'All ages',
      eligibility: 'Open to all',
      gender: 'Any',
      extraFields: [],
      order: 7,
      active: true,
      gallery: [
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271650/VR_08602_phq5ol.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271608/VR_08575_dfnzeo.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271695/VR_08553_nnfmtz.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271607/VR_08591_bnkuct.webp',
        'https://res.cloudinary.com/dmxhjifpo/image/upload/v1775271601/VR_08572_b6qd7e.webp',
      ],
    },
    {
      slug: 'business-excellence',
      title: 'Business Excellence Awards',
      tagline: '#Business Excellence',
      shortDesc: "Recognising India's most outstanding entrepreneurs and business leaders.",
      description: 'The Business Excellence Awards celebrate India\'s most inspiring entrepreneurs and business leaders. Get recognised on a national stage, connect with investors and brands, and establish your legacy.',
      image: '/images/image3.jpg',
      price: 300000,
      ageGroup: 'Entrepreneurs & business owners',
      eligibility: 'Business owners, entrepreneurs, professionals',
      gender: 'Any',
      extraFields: ['companyName'],
      order: 8,
      active: true,
      gallery: [],
    },
  ],

  cities: [
    { slug: 'hyderabad', name: 'Hyderabad', image: '/images/hyderabad.webp', order: 1, active: true, auditionDate: '19 July 2026', venue: 'Radisson Hyderabad Gachibowli' },
    { slug: 'mumbai', name: 'Mumbai', image: '/images/mumbai.webp', order: 2, active: true, auditionDate: 'To Be Announced', venue: 'Coming Soon' },
    { slug: 'delhi', name: 'Delhi', image: '/images/delhi.webp', order: 3, active: true, auditionDate: 'To Be Announced', venue: 'Coming Soon' },
    { slug: 'goa', name: 'Goa', image: '/images/goa.webp', order: 4, active: true, auditionDate: 'To Be Announced', venue: 'Coming Soon' },
    { slug: 'bangalore', name: 'Bangalore', image: '/images/banglore.webp', order: 5, active: true, auditionDate: 'To Be Announced', venue: 'Coming Soon' },
    { slug: 'kolkata', name: 'Kolkata', image: '/images/kolkata.webp', order: 6, active: true, auditionDate: 'To Be Announced', venue: 'Coming Soon' },
  ],

  hero: {
    images: [
      { url: '/images/image9.webp', alt: 'TFI National Platform' },
      { url: '/images/image7.webp', alt: 'TFI performance stage' },
      { url: '/images/image8.webp', alt: 'TFI dance and fashion' },
      { url: '/images/image10.webp', alt: 'TFI Stage Event' },
      { url: '/images/image1.jpg', alt: 'TFI Members' },
      { url: '/images/image6.webp', alt: 'Trend Fusion India fashion show' },
    ],
    headline: 'TREND FUSION INDIA',
    subheadline: 'Where Talent, Fashion, Business & Entertainment Converge',
    ctaPrimaryText: 'Register Now',
    ctaSecondaryText: 'Explore Categories',
  },

  about: {
    heading: 'Welcome to Trend Fusion India',
    subheading: "India's Most Dynamic Talent Discovery & Recognition Platform",
    body: `Trend Fusion India is a premium national platform that brings together fashion, talent, performance, and entrepreneurship under one powerful stage. With 8 Prestigious Titles & 6 Categories, the event celebrates excellence across industries while creating powerful networking opportunities for investors, brands, and rising talent. Our mission is to discover and empower the next generation of stars, providing them with the professional guidance and national stage they need to excel in their creative journeys.`,
    badgeText: "India's Most Dynamic Platform",
  },

  vision: {
    heading: 'Our Vision',
    subheading: 'Building India\'s most inclusive talent stage',
    body: `To create India's most inclusive and celebrated talent platform — where every individual regardless of background gets a stage to shine, be recognised, and connect with opportunities that transform their lives.`,
  },

  stats: [
    { label: 'Categories', value: 5, suffix: '' },
    { label: 'Titles', value: 8, suffix: '' },
    { label: 'Cities', value: 6, suffix: '' },
    { label: 'Participants', value: 500, suffix: '+' },
    { label: 'Edition', value: 2026, suffix: '' },
  ],

  mediaLounge: [
    {
      title: 'Trend Fusion India launches as India\'s first national fusion talent platform',
      publication: 'Deccan Chronicle',
      url: 'https://www.deccanchronicle.com/lifestyle/trend-fusion-india-launches-as-indias-first-national-fusion-talent-platform-1931370',
      image: '/images/image2.jpg',
      date: '2026',
    },
    {
      title: 'Grand curtain raiser event of Trend Fusion India TFI Hyderabad',
      publication: 'Ragalahari',
      url: 'https://www.ragalahari.com/localevents/189137/grand-curtain-raiser-event-of-trend-fusion-india-tfi-hyderabad.aspx',
      image: '/images/image3.jpg',
      date: '2026',
    },
  ],

  sponsors: {
    enabled: true,
    items: [
      { name: 'Sponsor 1', logo: '/images/sponsor-1.png', url: '#' },
      { name: 'Sponsor 2', logo: '/images/sponsor-2.png', url: '#' },
      // { name: 'Sponsor 3', logo: '/images/sponsor-3.png', url: '#' },
      // { name: 'Sponsor 4', logo: '/images/sponsor-4.png', url: '#' },
    ],
  },

  mediaPartners: {
    enabled: false,
    items: [
      { name: 'Media Partner 1', logo: '/images/Logo_TFI.png', url: '#' },
      { name: 'Media Partner 2', logo: '/images/Logo_TFI.png', url: '#' },
    ],
  },

  updates: [
    {
      title: 'Trend Fusion India Auditions Hyderabad',
      date: '19 July 2026',
      image: '/images/Logo_TFI.png',
      link: '/cities/hyderabad',
    },
    {
      title: 'Dance Emperor auditions in Hyderabad',
      date: '2026',
      image: '/images/Logo_TFI.png',
      link: '/categories/dance-emperor',
    },
  ],

  gallery: {
    photos: [] as { url: string; caption?: string }[],
    videos: [
      { youtubeId: 'https://www.youtube.com/shorts/lkFbYC18Gt4', title: 'TFI 2025 Highlights' },
    ],
  },

  footer: {
    tagline: 'Where Talent, Fashion & Business Converge',
    copyrightText: '© 2026 Trend Fusion India powered by ICONIC MULTIMEDIA. All rights reserved.',
    socialLinks: {
      facebook: 'https://www.facebook.com/OfficialTFI/',
      instagram: 'https://www.instagram.com/officialtrendfusionindia/',
      twitter: 'https://x.com/Officil_TFI',
      youtube: 'https://www.youtube.com/@TREND-FUSION-INDIA',
    },
    quickLinks: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Categories', href: '/categories' },
      { label: 'Cities', href: '/cities' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Contact us', href: '/contact' },
    ],
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Refund Policy', href: '/refund-policy' },
    ],
  },

  seo: {
    defaultTitle: 'Trend Fusion India — Talent, Fashion & Business Platform',
    defaultDescription: "Register for India's most dynamic talent platform. 8 categories including modeling, dance, rap, fitness and business excellence across 6 cities.",
    defaultOgImage: '/og-default.jpg',
    twitterHandle: '@Officil_TFI',
    siteUrl: 'https://www.trendfusionindia.com',
  },
}

export const getCategoryBySlug = (slug: string) =>
  siteConfig.categories.find(c => c.slug === slug) ?? null

export const getCityBySlug = (slug: string) =>
  siteConfig.cities.find(c => c.slug === slug) ?? null

export const getActiveCategories = () =>
  siteConfig.categories.filter(c => c.active).sort((a, b) => a.order - b.order)

export const getActiveCities = () =>
  siteConfig.cities.filter(c => c.active).sort((a, b) => a.order - b.order)
