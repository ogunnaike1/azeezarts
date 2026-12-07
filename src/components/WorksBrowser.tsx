"use client";

import { motion } from "framer-motion";
import { ArtworkCard } from "@/components/ArtworkCard";
import { artworks } from "@/lib/artworks";

export function WorksBrowser() {
  return (
    <div className="shell pb-[clamp(70px,9vw,130px)] pt-[clamp(40px,5vw,70px)]">
      <p className="mb-[clamp(22px,3vw,36px)] font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        Click on a painting to view its price and details
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] items-start gap-[clamp(24px,3vw,50px)]">
        {artworks.map((artwork, i) => (
          <motion.div
            key={artwork.slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: Math.min(i * 0.05, 0.4),
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <ArtworkCard artwork={artwork} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
