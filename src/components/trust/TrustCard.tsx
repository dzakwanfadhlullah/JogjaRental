import type { TrustItem } from "@/types/content";

export function TrustCard({ item }: { item: TrustItem }) {
  return (
    <article className="flex min-h-[390px] flex-col items-center justify-between px-8 py-16 text-center">
      <span className="h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
      <h3 className="display-label whitespace-pre-line text-[52px] md:text-[64px]">{item.title}</h3>
      <p className="max-w-[230px] text-[var(--muted)]">{item.description}</p>
    </article>
  );
}
