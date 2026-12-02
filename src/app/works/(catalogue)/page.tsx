import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { WorksBrowser } from "@/components/WorksBrowser";
import { artworks } from "@/lib/artworks";

export const metadata: Metadata = {
  title: "Works",
  description:
    "The full catalogue of original paintings by Azeezat — portraits, figures and scenes.",
};

export default function WorksPage() {
  return (
    <>
      <PageHeader
        eyebrow={`Catalogue · ${artworks.length} works`}
        title="Works"
      />
      <WorksBrowser />
    </>
  );
}
