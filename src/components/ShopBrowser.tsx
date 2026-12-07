"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { StatusBadge } from "@/components/StatusBadge";
import { Plate } from "@/components/Plate";
import { artworks, formatPrice, plateAlt, primaryImage } from "@/lib/artworks";

export function ShopBrowser() {
  return (
    <div className="shell pb-[clamp(70px,9vw,130px)] pt-[clamp(40px,5vw,70px)]">
      <p className="mb-[clamp(22px,3vw,36px)] font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        Click on a painting to view its price and details
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[clamp(26px,3.4vw,56px)]">
        {artworks.map((artwork, i) => (
          <motion.article
            key={artwork.slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: Math.min(i * 0.05, 0.4),
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link href={`/works/${artwork.slug}`} className="group block">
              <Plate
                tone={artwork.tone}
                src={primaryImage(artwork)?.url}
                alt={plateAlt(artwork)}
                ratio={artwork.ratio}
                sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                surfaceClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.05]"
              >
                <StatusBadge status={artwork.status} />
              </Plate>
            </Link>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[21px] leading-tight">
                <Link
                  href={`/works/${artwork.slug}`}
                  className="transition-colors duration-400 hover:text-accent"
                >
                  {artwork.title}
                </Link>
              </h3>
              {artwork.price !== null && artwork.status === "Available" && (
                <p className="font-mono text-[13px] tracking-[0.06em]">
                  {formatPrice(artwork.price)}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
