// lib/site.config.ts
// ⚠️  ALL PRICES ARE IN PAISE (₹1 = 100 paise)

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
    },
    {
      slug: 'best-physique',
      title: 'Best Physique',
      tagline: '#Best Physique',
      shortDesc: 'Fitness competition celebrating the best physique across India.',
      description: 'The Best Physique competition celebrates discipline, dedication, and physical excellence. Compete on a national stage and showcase the result of your hard work and commitment to fitness.',
      image: '/images/TFI_BestPhysique.webp',
      price: 200000,
      ageGroup: '18–45 years',
      eligibility: 'All genders welcome',
      gender: 'Any',
      extraFields: [],
      order: 4,
      active: true,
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
    },
  ],

  cities: [
    { slug: 'hyderabad', name: 'Hyderabad', image: '/images/hyderabad.webp', order: 1, active: true },
    { slug: 'mumbai', name: 'Mumbai', image: '/images/mumbai.webp', order: 2, active: true },
    { slug: 'delhi', name: 'Delhi', image: '/images/delhi.webp', order: 3, active: true },
    { slug: 'goa', name: 'Goa', image: '/images/goa.webp', order: 4, active: true },
    { slug: 'bangalore', name: 'Bangalore', image: '/images/banglore.webp', order: 5, active: true },
    { slug: 'kolkata', name: 'Kolkata', image: '/images/kolkata.webp', order: 6, active: true },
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
    { label: 'Categories', value: 6, suffix: '' },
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
      date: 'December 2024',
    },
    {
      title: 'Grand curtain raiser event of Trend Fusion India TFI Hyderabad',
      publication: 'Ragalahari',
      url: 'https://www.ragalahari.com/localevents/189137/grand-curtain-raiser-event-of-trend-fusion-india-tfi-hyderabad.aspx',
      image: '/images/image3.jpg',
      date: 'September 2024',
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
      title: 'Registrations now open for Hyderabad',
      date: 'March 2026',
      image: '/images/Logo_TFI.png',
      link: '/cities/hyderabad',
    },
    {
      title: 'Dance Emperor auditions in Mumbai',
      date: 'April 2026',
      image: '/images/Logo_TFI.png',
      link: '/categories/dance-emperor',
    },
  ],

  gallery: {
    photos: [
      { url: '/images/Gallery-1.webp', caption: '' },
      { url: '/images/Gallery-2P.webp', caption: '' },
      { url: '/images/Gallery-3.webp', caption: '' },
      { url: '/images/Gallery-4.webp', caption: '' },
      { url: '/images/Gallery-5.webp', caption: '' },
      { url: '/images/Gallery-6.webp', caption: '' },
      { url: '/images/Gallery-7.webp', caption: '' },
      { url: '/images/Gallery-8.webp', caption: '' },
      { url: '/images/Gallery-9.webp', caption: '' },
      { url: '/images/Gallery-10.webp', caption: '' },
      { url: '/images/Gallery-11.webp', caption: '' },
      { url: '/images/Gallery-12.webp', caption: '' },
      { url: '/images/Gallery-13.webp', caption: '' },
      { url: '/images/Gallery-14.webp', caption: '' },
      { url: '/images/Gallery-15.webp', caption: '' },
      { url: '/images/Gallery-16.webp', caption: '' },
      { url: '/images/Gallery-17.webp', caption: '' },
      { url: '/images/image6.webp', caption: '' },
      { url: '/images/image7.webp', caption: '' },
      { url: '/images/Gallery-18.webp', caption: '' },
    ],
    videos: [
      { youtubeId: 'https://www.youtube.com/shorts/lkFbYC18Gt4', title: 'TFI 2025 Highlights' },
    ],
  },

  footer: {
    tagline: 'Where Talent, Fashion & Business Converge',
    copyrightText: '© 2026 Trend Fusion India. All rights reserved.',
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
    siteUrl: 'https://trendfusionindia.com',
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
