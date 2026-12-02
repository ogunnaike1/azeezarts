import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Parallax, ScrubIn, Thread } from "@/components/Scroll";
import { SelectedWorks } from "@/components/SelectedWorks";
import { getFeatured } from "@/lib/artworks";
import { PhotoSlot } from "@/components/PhotoSlot";
import { studioPortrait } from "@/lib/site";

export default function HomePage() {
  const featured = getFeatured();

  return (
    <>
      <Hero />

      {/* Everything below rises over the pinned stage like a curtain, and a
          single thread, drawn by the scroll, runs down through all of it. */}
      <Thread className="z-20 -mt-[calc(var(--hh)*0.25)] rounded-t-[clamp(28px,4vw,56px)] bg-canvas shadow-[0_-40px_80px_-40px_rgba(74,52,42,0.4)]">
      {/* Selected works */}
      <SelectedWorks works={featured} />
      <div className="shell flex justify-center pb-[clamp(70px,9vw,130px)] pt-[clamp(20px,3vw,40px)]">
        <Link href="/works" className="btn btn-outline group">
          View all works
          <span className="font-mono transition-transform duration-500 group-hover:translate-x-1.5">
            →
          </span>
        </Link>
      </div>

      {/* Studio */}
      <section className="overflow-hidden band py-[clamp(70px,9vw,140px)]">
        <div className="shell flex justify-center">
          <Parallax speed={0.06} className="w-full max-w-[560px]">
            <ScrubIn y={40} clip={30} scale={0.9}>
              <PhotoSlot {...studioPortrait} sizes="(max-width: 600px) 100vw, 560px" />
            </ScrubIn>
          </Parallax>
        </div>
      </section>

      </Thread>
    </>
  );
}
