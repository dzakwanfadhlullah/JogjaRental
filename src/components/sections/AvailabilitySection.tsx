import { AvailabilityForm } from "@/components/ui/AvailabilityForm";
import { Reveal } from "@/components/ui/Reveal";

export function AvailabilitySection() {
  return (
    <section id="ketersediaan" className="section-border flex min-h-[825px] items-center justify-center bg-[#f3f3f1] px-[var(--page-gutter)] py-[110px]" aria-labelledby="availability-heading">
      <Reveal className="w-full max-w-[690px]">
        <div className="mb-14 text-center">
          <h2 id="availability-heading" className="editorial-heading">Cek ketersediaan unit</h2>
          <p className="mx-auto mt-6 max-w-[460px] text-[var(--muted)]">
            Tinggalkan detail perjalananmu, admin akan bantu cek unit dan estimasi biaya.
          </p>
        </div>
        <AvailabilityForm />
      </Reveal>
    </section>
  );
}
