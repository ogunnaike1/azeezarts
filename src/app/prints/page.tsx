import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Plate } from "@/components/Plate";
import { plateAlt, primaryImage } from "@/lib/artworks";
import { printable } from "@/lib/prints";

export const metadata: Metadata = {
  title: "Art Prints",
  description:
    "Art prints by Azeezat Arts on canvas or fine art paper, in three sizes, framed or unframed.",
};

export default function PrintsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Art prints by Azeezat Arts"
        title="Prints"
        intro="Choose a painting, then pick a canvas or fine art paper print, a size and whether you want it framed."
      />
      <div className="shell pb-[clamp(70px,9vw,130px)] pt-[clamp(40px,5vw,70px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] items-start gap-[clamp(24px,3vw,50px)]">
          {printable.map((artwork) => (
            <Link
              key={artwork.slug}
              href={`/prints/${artwork.slug}`}
              className="group block"
            >
              <Plate
                tone={artwork.tone}
                src={primaryImage(artwork)?.url}
                alt={plateAlt(artwork)}
                ratio={artwork.ratio}
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                surfaceClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
              />
              <h3 className="mt-4 font-display text-[21px] leading-tight">
                {artwork.title}
              </h3>
              <p className="mt-[6px] text-[11.5px] font-light tracking-[0.05em] text-muted">
                Art print
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
