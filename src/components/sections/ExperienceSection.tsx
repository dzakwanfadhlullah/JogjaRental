import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ExperienceGallery } from "@/components/experience/ExperienceGallery";

export function ExperienceSection() {
  return (
    <section className="section-border flex min-h-[1161px] flex-col justify-between gap-20 py-20 md:gap-0 md:py-[110px] md:pb-[140px]" aria-labelledby="experience-heading">
      <Reveal className="px-[var(--page-gutter)] text-center">
        <h2 id="experience-heading" className="editorial-heading mx-auto max-w-[950px]">Cara Paling Rapi untuk Menjelajah Jogja</h2>
        <div className="mt-10 flex flex-wrap justify-center gap-1 text-[13px] md:mt-14 md:text-[14px]">
          {["Armada", "Driver", "Perjalanan"].map((label, index) => (
            <span key={label} className={`border px-4 py-3 sm:px-6 sm:py-4 ${index === 0 ? "border-[var(--text)] text-[var(--text)]" : "border-transparent text-[var(--muted)]"}`}>{label}</span>
          ))}
        </div>
      </Reveal>
      <ExperienceGallery />
      <Reveal className="mx-auto max-w-[520px] px-6 text-left">
        <p className="text-[24px] leading-[1.12] tracking-[-0.03em]">
          Dari jemput bandara, city tour, sampai perjalanan luar kota, semua dibuat sederhana sejak pertama kali kamu booking.
        </p>
        <div className="mt-9 flex gap-8 text-[14px] font-medium">
          <Link href="/armada">Explore Armada →</Link>
          <Link href="/paket">Explore Paket →</Link>
        </div>
      </Reveal>
    </section>
  );
}
