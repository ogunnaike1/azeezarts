export const site = {
  /** Wordmark, rendered uppercase with tracking in the lockup. */
  name: "Azeezarts",
  /** How the artist is referred to in running copy. */
  artist: "Azeezat",
  tagline: "Originals",
  email: "ogunnaikeomoowo@gmail.com",
  /**
   * WhatsApp number in international format, digits only (no +, spaces or
   * leading zeros), e.g. "2348012345678". Set NEXT_PUBLIC_WHATSAPP_NUMBER, or
   * replace the fallback below. Every "order", "enquire" and "commission"
   * button on the site opens a chat with this number.
   */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "2347051445782",
  studios: [
    "15, Okeolugbade Street, Off Igbeba Road",
    "Ijebu Ode, Ogun State, Nigeria",
  ],
  description:
    "Art that speaks beyond appearance. Azeezarts Originals is a Nigerian art brand creating expressive paintings that explore identity, beauty, emotion and the human experience.",
};

/** A wa.me link that opens a chat with the studio, message pre-filled. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/", label: "Home", num: "01" },
  { href: "/works", label: "Works", num: "02" },
  { href: "/shop", label: "Shop", num: "03" },
  { href: "/prints", label: "Prints", num: "04" },
  { href: "/about", label: "About", num: "05" },
  { href: "/commissions", label: "Commissions", num: "06" },
  { href: "/contact", label: "Contact", num: "07" },
] as const;

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/azeezatarts" },
  { label: "Facebook", href: "https://www.facebook.com/share/1JNFGQQ6Ci/" },
  { label: "TikTok", href: "https://www.tiktok.com/@azeezarts" },
  { label: "WhatsApp", href: whatsappLink("Hello Azeezarts, I would like to know more about your paintings.") },
] as const;

/**
 * The hero fan hangs real catalogue works, referenced by slug, so the
 * paintings on the front page are the paintings in the shop. Listed left to
 * right across the arc; the middle one sits at the crown.
 */
export const heroSlugs = [
  "indigo-morning",
  "untitled-2",
  "serene",
  "sienna",
  "companion",
  "over-the-shoulder",
  "meadow",
] as const;

export const commissionSteps = [
  {
    num: "01",
    title: "The conversation",
    body:
      "We talk about the room, the light it gets, the scale it can hold and what you want the painting to carry. No fee, no obligation.",
    time: "Week one",
  },
  {
    num: "02",
    title: "Studies on paper",
    body:
      "Two or three small oil studies explore palette and composition. You choose the direction, and nothing proceeds until you do.",
    time: "Weeks two to four",
  },
  {
    num: "03",
    title: "The painting",
    body:
      "Built in thin glazes with drying time between layers. You see the work as it develops, and revisions are welcome.",
    time: "Two to four months",
  },
  {
    num: "04",
    title: "Packaging and delivery",
    body:
      "Once you approve the finished painting, it is varnished, signed and carefully packaged. Delivery is arranged with you.",
    time: "Two weeks",
  },
];

export const commissionSizes = [
  { name: "10 × 12 in", dims: "25 × 30 cm", price: "₦50,000" },
  { name: "20 × 24 in", dims: "51 × 61 cm", price: "₦145,000" },
  { name: "36 × 48 in", dims: "91 × 122 cm", price: "₦360,000" },
  { name: "36 × 60 in", dims: "91 × 152 cm", price: "₦380,000" },
];

/** A photograph slot: studio shots, the artist portrait, the social grid. */
export type Photo = {
  label: string;
  tone: string;
  ratio?: string;
  src?: string;
  alt?: string;
};

/** The studio frame beside the studio note on the home page. */
export const studioPortrait: Photo = {
  label: "At the easel",
  ratio: "0.75 / 1",
  tone: "#a5762f",
  src: "/studio/artist-portrait.jpg",
  alt: "The artist smiling in the studio next to a painting of a woman in a red gele",
};

/** A second, relaxed portrait of the artist, shown on the About page. */
export const artistSelfie: Photo = {
  label: "Azeezat",
  ratio: "1.333 / 1",
  tone: "#8a6a4a",
  src: "/studio/artist-selfie.jpg",
  alt: "A smiling-eyed portrait of the artist in a black headwrap and white ribbed top, an abstract painting behind her",
};

export const studioShots: Photo[] = [
  {
    label: "Detail — striped gele",
    ratio: "1.308 / 1",
    tone: "#4a6fc0",
    src: "/studio/detail-blue-gele.jpg",
    alt: "Close detail of a blue and white striped gele from Indigo Morning",
  },
  {
    label: "Detail — red gele",
    ratio: "2.097 / 1",
    tone: "#b0122a",
    src: "/studio/detail-red-gele.jpg",
    alt: "Close detail of the glossy folds of a red gele from the painting Serene",
  },
  {
    label: "Detail — meadow",
    ratio: "0.733 / 1",
    tone: "#cdbf5a",
    src: "/studio/detail-field.jpg",
    alt: "Close detail of wildflowers in the meadow of the painting Meadow",
  },
  {
    label: "Detail — the bow",
    ratio: "0.688 / 1",
    tone: "#a82a2a",
    src: "/studio/detail-bow.jpg",
    alt: "Close detail of the knotted red gele in the painting Untitled",
  },
];
