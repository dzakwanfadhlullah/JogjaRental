import type { TrustItem } from "@/types/content";

export function TrustCard({ item }: { item: TrustItem }) {
  return (
    <article className="flex min-h-[255px] flex-col items-center justify-between px-2 py-9 text-center md:min-h-[390px] md:px-8 md:py-16">
      <span className="h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
      <h3 className="display-label whitespace-pre-line text-[21px] md:text-[64px]">{item.title}</h3>
      <p className="max-w-[115px] text-[10px] leading-[1.35] text-[var(--muted)] md:max-w-[230px] md:text-[14px]">{item.description}</p>
    </article>
  );
}
