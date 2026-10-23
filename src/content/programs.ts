import { S3 } from "./site";

export const ytt = {
  dates: [
    { month: "Feb", range: "Feb 11 – Mar 5", year: "2027", days: "23 days", teachers: "Mandy, Via & Lily" },
    { month: "Apr", range: "Apr 4 – Apr 24", year: "2027", days: "21 days", teachers: "Mandy, Via & Lily" },
    { month: "May", range: "May 12 – Jun 3", year: "2027", days: "23 days", teachers: "Lily, Mandy & Via" },
  ],
  rooms: [
    { name: "Shared Villa", price: "2,490", detail: "4 twin beds, AC, river & jungle views" },
    { name: "Shared Twin Deluxe", price: "2,990", detail: "2 per room, balcony, desk, full bathroom" },
    { name: "Private Room", price: "3,670", detail: "King or twin bed, en-suite bathroom" },
    {
      name: "Private Deluxe",
      price: "4,220",
      detail: "King bed and balcony",
      badge: "Villa upgrade for first 3 bookings",
    },
  ],
  included: [
    "Tuition & 225-hr certification",
    "Accommodation",
    "3 vegan meals on course days",
    "Airport pickup from DPS",
    "1-hr Balinese massage",
    "Beach trip",
    "3 manuals + 2 philosophy books",
    "Online pre-course content",
    "Pool access & welcome drink",
    "Free lifetime re-attendance",
  ],
  excluded: ["Flights", "Tourist visa (~US$35)", "Airport tourist fee (~US$10)", "Meals on days off"],
  schedule: [
    { time: "7:00", label: "Pranayama & Meditation" },
    { time: "8:30", label: "Technique & Asana Lab" },
    { time: "11:00", label: "Yoga Class" },
    { time: "12:30", label: "Lunch & Rest" },
    { time: "2:30", label: "Study & Practice Teaching" },
    { time: "3:00", label: "Asana Lab & Special Topics" },
    { time: "5:00", label: "Dinner" },
    { time: "5:45", label: "Philosophy / Practicum" },
    { time: "7:15", label: "Pranayama & Meditation" },
  ],
  curriculum: [
    {
      title: "The Body",
      image: "/images/hatha-ytt.jpg",
      items: [
        "64 core hatha asanas, alignment & adjustments",
        "Vinyasa Sunrise & Sunset sequences",
        "Restorative-Yin & Shakti Flow",
        "Ayurveda, diet & healing herbs",
        "Women's wellness, pre & postnatal",
      ],
    },
    {
      title: "The Mind",
      image: "/images/yoga-meditation-training.jpg",
      items: ["Meditation techniques", "Yoga Nidra", "Pranayama", "Mantra & kirtan chanting", "25-hr meditation certificate"],
    },
    {
      title: "The Soul",
      image: "/images/graduate.jpg",
      items: [
        "Yoga, Tantra & Vedanta philosophy",
        "Chakras, bandha & mudra",
        "Kundalini energy practices",
        "Yoga Sutras & the 8 limbs",
        "The 8-Step Training Process",
      ],
    },
  ],
  teachers: [
    { name: "Lily Goncalves", role: "Founder · M.Ed. & E-RYT 500", text: "Creator of the 8-Step Training Process." },
    { name: "Mandy Cochrane", role: "Lead Teacher · E-RYT 500", text: "Experiential, trauma-informed teaching." },
    { name: "Via Vimala", role: "Lead Teacher · YTC 500", text: "Balinese spirituality, sound healing & mindful movement." },
  ],
  rooms3d: [
    { title: "4-Bed Shared Villa", video: `${S3}4-Bed+Shared+Villa+-+Inside+2.mp4`, poster: "/images/accommodation-options.jpg" },
    { title: "Shared Deluxe", video: `${S3}Shared+Deluxe+-+Inside2.mp4`, poster: "/images/spiritual-retreats.jpg" },
    { title: "Private Deluxe", video: `${S3}Private+Deluxe+-+Inside2.mp4`, poster: "/images/accommodations.jpg" },
    { title: "Private Suite", video: `${S3}Private+Suite+-+Inside2.mp4`, poster: "/images/ytt-overseas.jpg" },
  ],
  films: [
    { id: "aOdBN0gnzvQ", title: "Bali Yoga Teacher Training at Blooming Lotus Yoga" },
    { id: "5Puk5Ga0bu4", title: "Testimonial by Val" },
    { id: "BtxhgccaCd4", title: "Testimonial from Allie" },
    { id: "LaqNZ3Woi0Y", title: "Testimonial by Candice" },
  ],
};

export const retreats = {
  options: [
    {
      title: "4-Day Yoga Escape",
      nights: "3 nights",
      starts: "Sun & Wed",
      price: "350",
      perNight: "~US$117 / night",
      dayPass: "US$150 without stay",
      image: "/images/ytt-courses-ubud.jpg",
      extras: "1 workshop",
      href: "escape4" as const,
    },
    {
      title: "7-Day Yoga Bliss",
      nights: "6 nights",
      starts: "Sun",
      price: "700",
      perNight: "~US$117 / night",
      dayPass: "US$300 without stay",
      image: "/images/bali-yoga-retreat-5.jpg",
      extras: "3 workshops",
      href: "bliss7" as const,
    },
  ],
  included: [
    "Villa accommodation",
    "2 yoga classes daily",
    "Daily meditation & pranayama",
    "2 meals a day",
    "Balinese ceremony",
    "Pool & wi-fi",
    "Shuttle to Ubud",
  ],
  workshops: [
    { title: "Yoga Nidra", text: "Guided deep relaxation" },
    { title: "Chakras", text: "The body's energy centres" },
    { title: "Ayurveda", text: "Balance through daily rhythm" },
    { title: "Yogic Philosophy", text: "The roots of the practice" },
    { title: "Home Practice", text: "A routine you can keep" },
    { title: "Yogic Diet", text: "Eating for clarity & energy" },
    { title: "Daily Meditation", text: "Simple ways to sit" },
    { title: "Balinese Ceremony", text: "A traditional blessing" },
  ],
  nearby: [
    { value: "10", unit: "min", label: "to the waterfall" },
    { value: "15", unit: "min", label: "to central Ubud" },
    { value: "35", unit: "min", label: "to southern beaches" },
  ],
  villas: [
    { title: "Private Villas", text: "Your own space, plunge pools and jungle views.", image: "/images/family-villa.jpg" },
    { title: "Shared Villas", text: "Women-only shared rooms — perfect for solo travellers.", image: "/images/spiritual-retreats.jpg" },
    { title: "Pool & Gardens", text: "Shared pool above the Wos River valley.", image: "/images/bali-bliss-retreats.jpg" },
  ],
};

export const meditation = {
  formats: [
    {
      title: "Learn to Meditate",
      level: "Beginner · 7 days",
      text: "A gentle yoga & meditation retreat for those new to meditation.",
      items: ["Affordable-luxury resort stay", "2 meals a day", "2 yoga classes", "4 lifestyle workshops", "2 cultural events"],
      image: "/images/ubud-meditation-retreat.jpg",
      href: "bliss7" as const,
    },
    {
      title: "Silent Retreat",
      level: "Advanced · 7 days",
      text: "Five days of complete silence for experienced meditators.",
      items: ["On-site or offsite stay", "3 meals a day", "4 intensive sittings daily", "Daily yoga class", "Evening dharma talks"],
      image: "/images/ytt-courses-ubud.jpg",
      href: "silent" as const,
    },
  ],
  practices: [
    { title: "Breath Awareness", text: "Pranayama to steady the body and calm the mind." },
    { title: "Mantra", text: "Sacred sound to focus and uplift awareness." },
    { title: "Self-Inquiry", text: "Turning inward to discover who you truly are." },
  ],
};
