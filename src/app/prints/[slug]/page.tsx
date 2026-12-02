import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Plate } from "@/components/Plate";
import { PrintConfigurator } from "@/components/PrintConfigurator";
import { getArtwork, plateAlt, primaryImage } from "@/lib/artworks";
import { printable } from "@/lib/prints";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return printable.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const artwork = getArtwork(slug);
  if (!artwork) return { title: "Print not found" };
  return {
    title: `${artwork.title} — Art Print`,
    description: `${artwork.title}, art print by Azeezat Arts on canvas or fine art paper.`,
  };
}

export default async function PrintPage({ params }: Params) {
  const { slug } = await params;
  const artwork = getArtwork(slug);
  if (!artwork || !printable.includes(artwork)) notFound();

  return (
    <section className="shell pb-[clamp(60px,8vw,110px)] pt-[clamp(110px,13vw,180px)]">
      <Link
        href="/prints"
        className="mb-[clamp(30px,4vw,52px)] inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-muted transition-colors duration-400 hover:text-accent"
      >
        ← All prints
      </Link>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-[clamp(34px,5vw,84px)]">
        <Plate
          tone={artwork.tone}
          src={primaryImage(artwork)?.url}
          alt={plateAlt(artwork)}
          ratio={artwork.ratio}
          priority
          sizes="(max-width: 1000px) 100vw, 46vw"
        />

        <div className="lg:sticky lg:top-[120px]">
          <span className="eyebrow text-accent">Art Print by Azeezat Arts</span>
          <h1 className="mt-4 font-display text-[clamp(34px,4.6vw,68px)] leading-[1.02] tracking-[-0.02em]">
            {artwork.title}
          </h1>
          <div className="mt-9 max-w-[460px]">
            <PrintConfigurator artwork={artwork} />
          </div>
        </div>
      </div>
    </section>
  );
}
