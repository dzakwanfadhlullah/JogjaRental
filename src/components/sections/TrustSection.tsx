import { trustItems } from "@/data/trust";
import { TrustCard } from "@/components/trust/TrustCard";
import { Reveal } from "@/components/ui/Reveal";

export function TrustSection() {
  return (
    <section className="section-border md:min-h-[707px]" aria-labelledby="trust-heading">
      <Reveal className="flex min-h-[210px] items-center justify-center px-5 text-center md:min-h-[316px] md:px-[var(--page-gutter)]">
        <h2 id="trust-heading" className="editorial-heading">Kenapa Banyak yang Booking</h2>
      </Reveal>
      <div className="grid grid-cols-3 border-t border-[var(--line)]">
        {trustItems.map((item, index) => (
          <div key={item.title} className={index > 0 ? "border-l border-[var(--line)]" : ""}>
            <TrustCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
