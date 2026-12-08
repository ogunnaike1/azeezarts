import { artworks, type Artwork } from "@/lib/artworks";

export const printTypes = ["Canvas Art Print", "Fine Art Paper Print"] as const;
export type PrintType = (typeof printTypes)[number];

export const printSizes = ["8 × 12 inches", "10 × 15 inches", "16 × 24 inches"] as const;
export type PrintSize = (typeof printSizes)[number];

export const framings = ["Unframed", "Framed"] as const;
export type Framing = (typeof framings)[number];

/**
 * Prices in naira for every print type, size and framing. Framed prints cost
 * more than unframed ones. A `null` shows "Price on request" and sends the
 * enquiry on WhatsApp without a price. Framed prices are still to be set.
 */
export const printPrices: Record<
  PrintType,
  Record<PrintSize, Record<Framing, number | null>>
> = {
  "Canvas Art Print": {
    "8 × 12 inches": { Unframed: 15_000, Framed: null },
    "10 × 15 inches": { Unframed: 20_000, Framed: null },
    "16 × 24 inches": { Unframed: 35_000, Framed: null },
  },
  "Fine Art Paper Print": {
    "8 × 12 inches": { Unframed: 20_000, Framed: null },
    "10 × 15 inches": { Unframed: 25_000, Framed: null },
    "16 × 24 inches": { Unframed: 45_000, Framed: null },
  },
};

export function printPrice(
  type: PrintType,
  size: PrintSize,
  framing: Framing,
): number | null {
  return printPrices[type][size][framing];
}

/** Works kept out of the print shop. */
const notForPrint = new Set(["aya-oba"]);

/** Every painting with a photograph can be ordered as a print, except those listed above. */
export const printable: Artwork[] = artworks.filter(
  (a) => (a.images?.length ?? 0) > 0 && !notForPrint.has(a.slug),
);
