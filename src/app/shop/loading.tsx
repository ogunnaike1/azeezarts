import { PageHeader } from "@/components/PageHeader";
import { GallerySkeleton } from "@/components/GallerySkeleton";

export default function Loading() {
  return (
    <>
      <PageHeader
        eyebrow="Originals · direct from the studio"
        title="Shop"
        intro="Every painting listed here is an original painting done by the artist."
      />
      <GallerySkeleton count={6} />
    </>
  );
}
