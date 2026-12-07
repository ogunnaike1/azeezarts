import Link from "next/link";
import { StatusBadge } from "@/components/StatusBadge";
import { Plate } from "@/components/Plate";
import { formatPrice, plateAlt, primaryImage, type Artwork } from "@/lib/artworks";

/** A painting on its own, no caption: the image links to the work's page. */
export function ArtworkCard({
  artwork,
  className = "",
}: {
  artwork: Artwork;
  className?: string;
}) {
  return (
    <Link
      href={`/works/${artwork.slug}`}
      aria-label={artwork.title}
      className={`group block ${className}`}
    >
      <Plate
        tone={artwork.tone}
        src={primaryImage(artwork)?.url}
        alt={plateAlt(artwork)}
        ratio={artwork.ratio}
        sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
        surfaceClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.055]"
      >
        <StatusBadge status={artwork.status} />
        <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center bg-canvas/94 font-mono text-[13px] opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          →
        </span>
      </Plate>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <p className="font-display text-[19px] leading-tight">{artwork.title}</p>
        {artwork.price !== null && artwork.status === "Available" && (
          <p className="font-mono text-[13px] tracking-[0.06em]">
            {formatPrice(artwork.price)}
          </p>
        )}
      </div>
    </Link>
  );
}
