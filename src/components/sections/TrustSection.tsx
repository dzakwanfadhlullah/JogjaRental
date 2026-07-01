import { trustItems } from "@/data/trust";
import { TrustCard } from "@/components/trust/TrustCard";
import { Reveal } from "@/components/ui/Reveal";

export function TrustSection() {
  return (
    <section className="section-border min-h-[707px]" aria-labelledby="trust-heading">
      <Reveal className="flex min-h-[316px] items-center justify-center px-[var(--page-gutter)] text-center">
        <h2 id="trust-heading" className="editorial-heading">Kenapa Banyak yang Booking</h2>
      </Reveal>
      <div className="grid border-t border-[var(--line)] md:grid-cols-3">
        {trustItems.map((item, index) => (
          <div key={item.title} className={index > 0 ? "border-t border-[var(--line)] md:border-l md:border-t-0" : ""}>
            <TrustCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}
