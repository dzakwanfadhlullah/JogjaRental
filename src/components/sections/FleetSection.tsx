import { fleets } from "@/data/fleet";
import { FleetCard } from "@/components/fleet/FleetCard";

export function FleetSection() {
  return (
    <section id="armada" className="section-border grid h-[986px] md:h-auto md:min-h-[761px] md:grid-cols-2" aria-label="Featured Fleet">
      {fleets.map((fleet, index) => (
        <div key={fleet.id} className={index > 0 ? "border-t border-[var(--line)] md:border-l md:border-t-0" : ""}>
          <FleetCard fleet={fleet} />
        </div>
      ))}
    </section>
  );
}
