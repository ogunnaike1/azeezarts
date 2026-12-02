import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ShopBrowser } from "@/components/ShopBrowser";
import Link from "next/link";
import { CommissionCta } from "@/components/CommissionCta";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Original paintings available direct from the studio. One-of-one works direct from the studio.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="Originals · direct from the studio"
        title="Shop"
        intro="Every painting listed here is an original painting done by the artist. Open a painting to enquire or order in a WhatsApp chat with the studio."
      />
      <ShopBrowser />
      <section className="shell pb-[clamp(60px,8vw,110px)]">
        <div className="flex flex-wrap items-center justify-between gap-6 border-y border-line py-9">
          <div>
            <h2 className="m-0 font-display text-[clamp(24px,3vw,38px)]">
              Art prints
            </h2>
            <p className="mt-2 max-w-[34em] text-[14px] font-light leading-[1.8] text-ink-soft">
              Prefer a print? Choose canvas or fine art paper, a size, framed
              or unframed.
            </p>
          </div>
          <Link href="/prints" className="btn btn-outline group">
            Shop art prints
            <span className="font-mono transition-transform duration-500 group-hover:translate-x-1.5">
              →
            </span>
          </Link>
        </div>
      </section>
      <CommissionCta />
    </>
  );
}
