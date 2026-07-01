import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ExperienceGallery } from "@/components/experience/ExperienceGallery";
import { MobileExperience } from "@/components/experience/MobileExperience";

export function ExperienceSection() {
  return (
    <section className="section-border flex flex-col gap-10 px-5 py-20 md:min-h-[1161px] md:justify-between md:gap-0 md:px-0 md:py-[110px] md:pb-[140px]" aria-labelledby="experience-heading">
      <Reveal className="text-center md:px-[var(--page-gutter)]">
        <h2 id="experience-heading" className="editorial-heading mx-auto max-w-[950px]">Cara Paling Rapi untuk Menjelajah Jogja</h2>
        <div className="mt-14 hidden justify-center gap-1 text-[14px] md:flex">
          {["Armada", "Driver", "Perjalanan"].map((label, index) => (
            <span key={label} className={`border px-6 py-4 ${index === 0 ? "border-[var(--text)] text-[var(--text)]" : "border-transparent text-[var(--muted)]"}`}>{label}</span>
          ))}
        </div>
      </Reveal>
      <MobileExperience />
      <ExperienceGallery />
      <Reveal className="mx-auto max-w-[520px] text-left md:px-6">
        <p className="text-[26px] leading-[1.15] tracking-[-0.04em] md:text-[24px] md:leading-[1.12]">
          Dari jemput bandara, city tour, sampai perjalanan luar kota, semua dibuat sederhana sejak pertama kali kamu booking.
        </p>
        <div className="mt-10 flex justify-center gap-10 text-[14px] font-medium md:mt-9 md:gap-8">
          <Link href="/armada" className="flex min-h-10 items-center">Explore Armada →</Link>
          <Link href="/paket" className="flex min-h-10 items-center">Explore Paket →</Link>
        </div>
      </Reveal>
    </section>
  );
}
