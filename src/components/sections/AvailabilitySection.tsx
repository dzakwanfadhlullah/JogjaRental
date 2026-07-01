import { AvailabilityForm } from "@/components/ui/AvailabilityForm";
import { Reveal } from "@/components/ui/Reveal";

export function AvailabilitySection() {
  return (
    <section id="ketersediaan" className="section-border flex min-h-[760px] items-center justify-center bg-[#f3f3f1] px-5 py-20 md:min-h-[825px] md:px-[var(--page-gutter)] md:py-[110px]" aria-labelledby="availability-heading">
      <Reveal className="w-full max-w-[690px]">
        <div className="mb-12 text-left md:mb-14 md:text-center">
          <h2 id="availability-heading" className="editorial-heading">Cek ketersediaan unit</h2>
          <p className="mt-5 max-w-[460px] text-[15px] leading-[1.45] text-[var(--muted)] md:mx-auto md:mt-6 md:text-[14px]">
            Tinggalkan detail perjalananmu, admin akan bantu cek unit dan estimasi biaya.
          </p>
        </div>
        <AvailabilityForm />
      </Reveal>
    </section>
  );
}
