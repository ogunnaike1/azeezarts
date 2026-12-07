import type { ArtworkStatus } from "@/lib/artworks";

/** Small label pinned to the top-left corner of a painting's frame. */
export function StatusBadge({ status }: { status: ArtworkStatus }) {
  return (
    <span className="pointer-events-none absolute left-3 top-3 z-[3] bg-canvas/92 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
      {status}
    </span>
  );
}
