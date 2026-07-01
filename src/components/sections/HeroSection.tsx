import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function HeroSection() {
  return (
    <section className="relative min-h-[826px] px-[var(--page-gutter)] pb-12 pt-7" aria-labelledby="hero-heading">
      <h1 id="hero-heading" className="display-wordmark relative z-10 whitespace-nowrap">
        Jogja Rental
      </h1>
      <div className="relative z-20 mt-4 md:mt-5">
        <Navbar />
      </div>

      <div className="pointer-events-none absolute inset-x-[2%] bottom-[205px] top-[150px] sm:inset-x-[6%] md:inset-x-[8%] md:bottom-[80px] md:top-[145px]">
        <Image
          src="/images/jogja-rental/hero-car.png"
          alt="Mobil rental bersih untuk perjalanan di Jogja"
          fill
          priority
          sizes="(max-width: 768px) 95vw, 80vw"
          className="object-contain object-center"
        />
      </div>

      <div className="absolute inset-x-[var(--page-gutter)] bottom-7 z-20 flex flex-col items-stretch gap-5 md:bottom-12 md:flex-row md:items-end md:justify-between md:gap-8">
        <div>
          <p className="display-label text-[36px] text-[var(--accent)] md:text-[50px]">JOGJA</p>
          <p className="mt-2 text-[14px]">Mulai dari Rp350.000 / 12 jam</p>
        </div>
        <div className="grid grid-cols-2 items-end gap-2 md:flex md:max-w-[450px] md:gap-8">
          <p className="hidden max-w-[220px] text-[14px] text-[var(--muted)] md:block">
            Sewa mobil di Jogja untuk wisata, bisnis, bandara, dan perjalanan luar kota.
          </p>
          <ArrowLink href="#armada" className="w-full gap-3 px-3 sm:px-[18px]">Lihat Armada</ArrowLink>
          <ArrowLink href="#ketersediaan" className="w-full gap-3 px-3 sm:px-[18px]" dark>Booking</ArrowLink>
        </div>
      </div>
    </section>
  );
}
