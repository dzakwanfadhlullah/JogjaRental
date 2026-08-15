import type { TrustItem } from "@/types/content";

export function TrustCard({ item }: { item: TrustItem }) {
  return (
    <article className="grid min-h-[156px] grid-cols-[20px_minmax(0,0.8fr)_minmax(110px,1fr)] items-center gap-4 px-5 py-7 sm:flex sm:min-h-[255px] sm:flex-col sm:justify-between sm:px-2 sm:py-9 sm:text-center md:min-h-[390px] md:px-8 md:py-16">
      <span className="h-2 w-2 bg-[var(--accent)]" aria-hidden="true" />
      <h3 className="display-label whitespace-pre-line text-[25px] sm:text-[21px] md:text-[64px]">{item.title}</h3>
      <p className="text-[12px] leading-[1.4] text-[var(--muted)] sm:max-w-[115px] sm:text-[10px] sm:leading-[1.35] md:max-w-[230px] md:text-[14px]">{item.description}</p>
    </article>
  );
}
