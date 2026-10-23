const LIVE = "https://www.blooming-lotus-yoga.com";

export const site = {
  name: "Blooming Lotus Yoga",
  company: "Blooming Lotus Yoga Limited",
  tagline: "Heart-Based, Holistic Yoga School & Lifelong Community",
  pillars: ["Reconnect Within", "Deepen Your Practice", "Transform Your Life"],
  description:
    "Yoga Alliance certified 225-hour yoga teacher training, 4 & 7 day yoga retreats and meditation retreats in Ubud, Bali.",
  yaId: "46197",
};

export const nav = [
  { label: "Teacher Training", href: "/yoga-teacher-training" },
  { label: "Yoga Retreats", href: "/yoga-retreats" },
  { label: "Meditation", href: "/meditation-retreats" },
  { label: "Contact", href: "/contact" },
] as const;

export const contact = {
  address: ["Br. Mawang Kaja, Lodtunduh", "Ubud, Gianyar, Bali 80571", "Indonesia"],
  phone: "(021) 29553600",
  phoneHref: "tel:+622129553600",
  whatsapp: "+62 819 9903 6200",
  whatsappHref: "https://wa.me/6281999036200",
  teacherWhatsappHref: "https://wa.me/6281999555492",
  messengerHref: "https://m.me/bloominglotusyogaretreat",
  hongKong: ["Room 2302, 23/F", "Lee Garden Two", "28 Yun Ping Road", "Causeway Bay, Hong Kong"],
  mapEmbed:
    "https://www.google.com/maps?q=Blooming+Lotus+Yoga,+Br.+Mawang+Kaja,+Lodtunduh,+Ubud,+Bali&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Blooming+Lotus+Yoga+Lodtunduh+Ubud",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/bloominglotusyoga/", count: "7,417", unit: "followers" },
  { name: "Facebook", href: "https://www.facebook.com/BloomingLotusYogaRetreat", count: "12,680", unit: "fans" },
  { name: "YouTube", href: "https://www.youtube.com/@BloomingLotusYogaBali", count: "461", unit: "subscribers" },
  { name: "X", href: "https://x.com/UbudYogaRetreat", count: "1,554", unit: "followers" },
] as const;

export const links = {
  register: `${LIVE}/200hr-teacher-training/#register`,
  bookRoom: `${LIVE}/checkout/?add-to-cart=728`,
  retreatBook: `${LIVE}/bali-retreats/#booknow`,
  escape4: `${LIVE}/bali-escape-retreat/`,
  bliss7: `${LIVE}/bali-bliss-retreat/`,
  silent: `${LIVE}/silent-meditation-retreats/`,
  meditationApply: `${LIVE}/meditation-retreats/#apply`,
  yogaAlliance: "https://app.yogaalliance.org/schoolpublicprofile/0013g000002phUpAAI/blooming-lotus-yoga",
  tripadvisor:
    "https://www.tripadvisor.com/Attraction_Review-g297701-d6599001-Reviews-Blooming_Lotus_Yoga-Ubud_Gianyar_Regency_Bali.html",
  google: "https://www.google.com/maps/search/?api=1&query=Blooming+Lotus+Yoga+Ubud",
  courses: "https://courses.blooming-lotus-yoga.com/",
  giving: `${LIVE}/giving/`,
  graduates: `${LIVE}/graduate-students/`,
  vidya: `${LIVE}/vidya/`,
  blog: `${LIVE}/bliss/`,
  podcast: `${LIVE}/drops-of-nectar/`,
  privacy: `${LIVE}/privacy`,
  terms: `${LIVE}/terms`,
  costReview: `${LIVE}/bali-yoga-teacher-training-cost/`,
};

export const awards = [
  { src: "/badges/tripadvisor.png", alt: "TripAdvisor Certificate of Excellence" },
  { src: "/badges/retreat-of-the-year.png", alt: "Prestige Awards — Yoga Retreat of the Year, Bali" },
  { src: "/badges/tha-2021.png", alt: "Travel & Hospitality Award Winner 2021" },
];

export const yaBadges = [
  { src: "/badges/rys200.png", alt: "Yoga Alliance Registered Yoga School RYS 200" },
  { src: "/badges/eryt500.png", alt: "Yoga Alliance Experienced Registered Yoga Teacher E-RYT 500" },
  { src: "/badges/yacep.png", alt: "Yoga Alliance Continuing Education Provider YACEP" },
];

export const featured = [
  { src: "/badges/featured-1.jpg", alt: "Yoga Alliance" },
  { src: "/badges/featured-4.jpg", alt: "Yoga Journal" },
  { src: "/badges/featured-2.jpg", alt: "Namaste Yoga" },
  { src: "/badges/featured-3.jpg", alt: "YogaTrail" },
];

export const S3 = "https://bloominglotusyoga.s3.us-east-2.amazonaws.com/BLY+Accommodations/";
