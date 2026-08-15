import { fleets } from "@/data/fleet";
import { FleetCard } from "@/components/fleet/FleetCard";
import { Reveal } from "@/components/ui/Reveal";

export function FleetSection() {
  return (
    <section id="armada" className="section-border grid md:min-h-[761px] md:grid-cols-2" aria-label="Featured Fleet">
      {fleets.map((fleet, index) => (
        <div key={fleet.id} className={index > 0 ? "border-t border-[var(--line)] md:border-l md:border-t-0" : ""}>
          <Reveal className="h-full" delay={index * 0.1}>
            <FleetCard fleet={fleet} />
          </Reveal>
        </div>
      ))}
    </section>
  );
}
