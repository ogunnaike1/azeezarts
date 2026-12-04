export type ArtworkStatus = "Available" | "Reserved" | "Sold";

export type ArtworkCategory =
  | "Interior"
  | "Landscape"
  | "Portrait"
  | "Study";

/** Where a photograph of a work is used. */
export type ImageRole = "primary" | "detail" | "in-situ" | "verso";

export type ArtworkImage = {
  /** Public path (`/artwork/…`) or a full CDN URL once storage is wired up. */
  url: string;
  role: ImageRole;
  /** Describe the painting, not the file. Read aloud by screen readers. */
  alt: string;
};

export type Artwork = {
  slug: string;
  title: string;
  year: number;
  medium: string;
  dims: string;
  /** Price in whole Nigerian naira. Works that are not for sale use `null`. */
  price: number | null;
  category: ArtworkCategory;
  series: string;
  status: ArtworkStatus;
  /** Aspect ratio for the plate, as a CSS `aspect-ratio` value. */
  ratio: string;
  /**
   * The dominant pigment of the painting, as a single solid colour. Plates
   * render this as a lit, woven field — never as a gradient. Each one is a
   * real pigment so the catalogue reads as a body of work rather than a
   * swatch library.
   */
  tone: string;
  /** Human name for the pigment, shown on the detail page. */
  pigment: string;
  /**
   * Photography for this work. Until a `primary` image exists the site falls
   * back to `tone`, so the catalogue can be photographed a few works at a time.
   * The detail page also uses `detail`, `in-situ` and `verso` for its thumbnails.
   */
  images?: ArtworkImage[];
  story: string;
  featured?: boolean;
};

export const artworks: Artwork[] = [
  {
    slug: "companion",
    title: "Companion",
    year: 2026,
    medium: "Oil on canvas",
    dims: "24 × 36 in · 61 × 91 cm",
    price: 270_000,
    category: "Portrait",
    series: "Gele",
    status: "Available",
    ratio: "0.661 / 1",
    tone: "#8fb0dc",
    pigment: "Cerulean",
    images: [
      {
        url: "/artwork/companion.jpg",
        role: "primary",
        alt: "A woman in a burgundy velvet gown and pleated gele sits on a yellow sofa holding an orange tabby cat, a tall plant and a blue sky behind her",
      },
    ],
    story:
      "A woman in burgundy velvet and a sculpted gele settles into a mustard sofa with her ginger cat. Everything is soft except her gaze, which stays level with yours.",
    featured: true,
  },
  {
    slug: "sienna",
    title: "Sienna",
    year: 2026,
    medium: "Oil on canvas",
    dims: "24 × 36 in · 61 × 91 cm",
    price: 250_000,
    category: "Portrait",
    series: "Gele",
    status: "Available",
    ratio: "0.676 / 1",
    tone: "#5f6670",
    pigment: "Cadmium yellow",
    images: [
      {
        url: "/artwork/sienna.jpg",
        role: "primary",
        alt: "A woman in a folded golden gele and bright blue eyeshadow against a grey ground, a blue butterfly resting on her shoulder",
      },
    ],
    story:
      "A gele folded like origami in cadmium yellow, bright blue lids and a single butterfly landing on the shoulder — stillness with one small movement in it.",
    featured: true,
  },
  {
    slug: "serene",
    title: "Serene",
    year: 2026,
    medium: "Oil on canvas",
    dims: "20 × 24 in · 51 × 61 cm",
    price: 170_000,
    category: "Portrait",
    series: "Gele",
    status: "Available",
    ratio: "0.814 / 1",
    tone: "#1f7f93",
    pigment: "Alizarin crimson",
    images: [
      {
        url: "/artwork/serene.jpg",
        role: "primary",
        alt: "A woman looks down beneath a huge glossy red gele, her eyelids painted pale blue, against a teal background",
      },
    ],
    story:
      "The gele is the whole sky of this painting: glossy, heavy, lit from above. Beneath it a face lowered in thought, lids washed in cool blue.",
    featured: true,
  },
  {
    slug: "indigo-morning",
    title: "Indigo Morning",
    year: 2025,
    medium: "Oil on canvas",
    dims: "18 × 24 in · 46 × 61 cm",
    price: 1_350_000,
    category: "Portrait",
    series: "Gele",
    status: "Available",
    ratio: "0.745 / 1",
    tone: "#6f7fb0",
    pigment: "Ultramarine",
    images: [
      {
        url: "/artwork/indigo-morning.jpg",
        role: "primary",
        alt: "A woman in profile looks down, wearing a blue and white striped gele, a gold earring and a red bead necklace",
      },
    ],
    story:
      "A profile in blue stripes and coral beads. The painting is built from one colour family, so the warmth of the skin does all the talking.",
    featured: true,
  },
  {
    slug: "aya-oba",
    title: "Aya Oba",
    year: 2026,
    medium: "Oil on canvas",
    dims: "10 × 12 in · 25 × 30 cm",
    price: null,
    category: "Portrait",
    series: "Gele",
    status: "Available",
    ratio: "0.745 / 1",
    tone: "#5f80c8",
    pigment: "Cobalt blue",
    images: [
      {
        url: "/artwork/aya-oba.jpg",
        role: "primary",
        alt: "A woman in profile looks down, wearing a tall blue and white striped gele, a gold earring and a red bead necklace against a soft blue ground",
      },
    ],
    story:
      "A woman in profile beneath a tall gele striped in blue and white, her gaze lowered, a string of red beads at her neck.",
  },
  {
    slug: "together-alone",
    title: "Together, Alone",
    year: 2025,
    medium: "Oil on canvas",
    dims: "36 × 24 in · 91 × 61 cm",
    price: 3_600_000,
    category: "Interior",
    series: "Scenes",
    status: "Available",
    ratio: "1.45 / 1",
    tone: "#c4622a",
    pigment: "Cadmium orange",
    images: [
      {
        url: "/artwork/together-alone.jpg",
        role: "primary",
        alt: "Four faceless figures on a green sofa in an orange room, three of them looking into their phones, the fourth fading into the wall",
      },
    ],
    story:
      "A room full of people and no one in it. Three faces are lost to screens; the fourth has already begun to dissolve into the wall behind.",
    featured: true,
  },
  {
    slug: "untitled-2",
    title: "Untitled",
    year: 2026,
    medium: "Oil on canvas",
    dims: "20 × 24 in · 51 × 61 cm",
    price: null,
    category: "Portrait",
    series: "Gele",
    status: "Sold",
    ratio: "0.75 / 1",
    tone: "#3f8a82",
    pigment: "Permanent red",
    images: [
      {
        url: "/artwork/untitled-2.jpg",
        role: "primary",
        alt: "A woman in a large red bow-tied gele with white eyeshadow and lashes, a silver earring and a white collar against a green-blue ground",
      },
    ],
    story:
      "A gele tied as a great red bow, white eyeshadow and painted lashes — ceremony and confidence in the same picture.",
    featured: true,
  },
  {
    slug: "over-the-shoulder",
    title: "Over the Shoulder",
    year: 2025,
    medium: "Oil on canvas",
    dims: "12 × 16 in · 30 × 41 cm",
    price: 1_050_000,
    category: "Portrait",
    series: "Portraits",
    status: "Available",
    ratio: "0.73 / 1",
    tone: "#c89a82",
    pigment: "Burnt orange",
    images: [
      {
        url: "/artwork/over-the-shoulder.jpg",
        role: "primary",
        alt: "A woman in an orange headwrap looks back over her shoulder, her face half in shadow, a blue cloth at the edge of the frame",
      },
    ],
    story:
      "Painted almost entirely in shadow: an orange headwrap, one lit cheek, and a glance back over the shoulder.",
  },
  {
    slug: "meadow",
    title: "Meadow",
    year: 2025,
    medium: "Oil on canvas",
    dims: "24 × 36 in · 61 × 91 cm",
    price: null,
    category: "Landscape",
    series: "Scenes",
    status: "Reserved",
    ratio: "0.693 / 1",
    tone: "#8fa6d8",
    pigment: "Naples yellow",
    images: [
      {
        url: "/artwork/meadow.jpg",
        role: "primary",
        alt: "A woman in a long red robe with dark hair stands in a yellow flower meadow looking toward distant mountains and birds",
      },
    ],
    story:
      "A figure in red walks a path of light through a meadow, mountains ahead and a flock of birds crossing the blue.",
  },
  {
    slug: "olofofo",
    title: "Olofofo",
    year: 2025,
    medium: "Acrylic on canvas",
    dims: "24 × 36 in · 61 × 91 cm",
    price: null,
    category: "Portrait",
    series: "Figures",
    status: "Reserved",
    ratio: "1.461 / 1",
    tone: "#d2522a",
    pigment: "Cadmium orange",
    images: [
      {
        url: "/artwork/olofofo.jpg",
        role: "primary",
        alt: "Two elongated women built from short strokes of colour, one in a red dress and blue head wrap, the other in green and yellow leaning in to whisper, against an orange sky and blue hills",
      },
    ],
    story:
      "Two women lean together against an orange sky, one cupping a hand to whisper a secret. The figures are built from hundreds of short, rhythmic strokes, so the whole surface hums like woven cloth.",
  },
  {
    slug: "peace-at-home",
    title: "Peace at Home",
    year: 2025,
    medium: "Oil on canvas",
    dims: "Size on request",
    price: null,
    category: "Interior",
    series: "Figures",
    status: "Reserved",
    ratio: "0.655 / 1",
    tone: "#2f7a3a",
    pigment: "Sap green",
    images: [
      {
        url: "/artwork/peace-at-home.jpg",
        role: "primary",
        alt: "A woman in a blue denim outfit lies upside down on a pink sofa with her legs in the air, in a room with a green wall, yellow curtains, a blue rug and a low wooden table",
      },
    ],
    story:
      "A woman sprawls upside down across a pink sofa, legs kicked up toward the lamp, in a room of saturated greens, yellows and blues. A painting about rest, play and doing nothing at all.",
  },
  {
    slug: "untitled",
    title: "Untitled",
    year: 2025,
    medium: "Oil on canvas",
    dims: "20 × 24 in · 51 × 61 cm",
    price: null,
    category: "Portrait",
    series: "Portraits",
    status: "Reserved",
    ratio: "0.771 / 1",
    tone: "#2f9aa0",
    pigment: "Viridian",
    images: [
      {
        url: "/artwork/untitled.jpg",
        role: "primary",
        alt: "A portrait of an older man in round glasses and a pale green shirt with a pen in his pocket, against a teal and green glowing ground",
      },
    ],
    story:
      "A commissioned portrait of a man in round glasses and a pale green shirt, a pen in his breast pocket and a halo of light behind him.",
  },
  {
    slug: "two-of-us",
    title: "Two of Us",
    year: 2025,
    medium: "Coloured pencil on paper, framed",
    dims: "16 × 12 in · 41 × 30 cm",
    price: null,
    category: "Study",
    series: "Portraits",
    status: "Sold",
    ratio: "1.36 / 1",
    tone: "#3f8fb0",
    pigment: "Cerulean",
    images: [
      {
        url: "/artwork/two-of-us-flat.jpg",
        role: "primary",
        alt: "A coloured-pencil portrait of two women side by side against a blue background, one in braids and one in a pink headband",
      },
      {
        url: "/artwork/two-of-us.jpg",
        role: "in-situ",
        alt: "The same coloured-pencil double portrait in an ornate gold frame",
      },
    ],
    story:
      "A commissioned double portrait in coloured pencil — two people leaning in close, drawn in layers until the skin glows.",
  },
];

export const categories: ArtworkCategory[] = [
  "Interior",
  "Landscape",
  "Portrait",
  "Study",
];

export const seriesNames: string[] = Array.from(
  new Set(artworks.map((a) => a.series)),
);

export function getArtwork(slug: string): Artwork | undefined {
  return artworks.find((a) => a.slug === slug);
}

export function getFeatured(): Artwork[] {
  return artworks.filter((a) => a.featured);
}

export function getRelated(artwork: Artwork, limit = 4): Artwork[] {
  const sameSeries = artworks.filter(
    (a) => a.series === artwork.series && a.slug !== artwork.slug,
  );
  if (sameSeries.length >= limit) return sameSeries.slice(0, limit);
  const filler = artworks.filter(
    (a) => a.slug !== artwork.slug && a.series !== artwork.series,
  );
  return [...sameSeries, ...filler].slice(0, limit);
}

/** The photograph for a given role, if one has been supplied. */
export function imageFor(
  artwork: Artwork,
  role: ImageRole,
): ArtworkImage | undefined {
  return artwork.images?.find((i) => i.role === role);
}

/** The main photograph of a work, used by every card, plate and thumbnail. */
export function primaryImage(artwork: Artwork): ArtworkImage | undefined {
  return imageFor(artwork, "primary");
}

/** Alt text that stays useful whether or not a photograph exists. */
export function plateAlt(artwork: Artwork): string {
  return (
    primaryImage(artwork)?.alt ??
    `${artwork.title}, ${artwork.year} — ${artwork.medium}, ${artwork.dims}`
  );
}

/** Works that can actually be bought: priced, and not already spoken for. */
export function isPurchasable(artwork: Artwork): boolean {
  return artwork.price !== null && artwork.status === "Available";
}

export function formatPrice(price: number | null): string {
  if (price === null) return "Price on request";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);
}
