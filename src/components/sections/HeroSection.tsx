import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Entrance } from "@/components/ui/Entrance";

export function HeroSection() {
  return (
    <section className="relative h-[720px] overflow-hidden sm:h-[738px] md:min-h-[826px]" aria-labelledby="hero-heading">
      <div className="relative h-full px-5 pt-6 md:hidden">
        <Entrance className="relative z-10" delay={0.05}>
          <h1 id="hero-heading" className="display-wordmark whitespace-nowrap">Jogja Rental</h1>
        </Entrance>
        <Entrance className="relative z-20 mt-2 border-y border-[var(--line)]" delay={0.14}>
          <Navbar />
        </Entrance>

        <Entrance className="pointer-events-none absolute inset-x-[-8%] bottom-[138px] top-[112px] sm:inset-x-[-14%]" delay={0.12} mode="scale">
          <Image
            src="/images/jogja-rental/hero-car.png"
            alt="Mobil rental bersih untuk perjalanan di Jogja"
            fill
            priority
            sizes="116vw"
            className="object-contain object-center"
          />
        </Entrance>

        <Entrance className="absolute inset-x-5 bottom-8 z-20 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3" delay={0.36}>
          <div className="min-w-0">
            <p className="display-label text-[32px] text-[var(--accent)] sm:text-[34px]">JOGJA</p>
            <p className="mt-1 text-[13px]">Mulai dari Rp350.000 / 12 jam</p>
          </div>
          <ArrowLink href="#ketersediaan" className="min-w-[108px] gap-5 px-4">Booking</ArrowLink>
        </Entrance>
      </div>

      <div className="relative hidden h-full px-[var(--page-gutter)] pb-12 pt-7 md:block">
        <Entrance className="relative z-10" delay={0.05}><h1 className="display-wordmark whitespace-nowrap">Jogja Rental</h1></Entrance>
        <Entrance className="relative z-20 mt-5" delay={0.14}><Navbar /></Entrance>
        <Entrance className="pointer-events-none absolute inset-x-[8%] bottom-[80px] top-[145px]" delay={0.12} mode="scale">
          <Image
            src="/images/jogja-rental/hero-car.png"
            alt=""
            fill
            priority
            sizes="80vw"
            className="object-contain object-center"
          />
        </Entrance>
        <Entrance className="absolute inset-x-[var(--page-gutter)] bottom-12 z-20 flex items-end justify-between gap-8" delay={0.36}>
          <div>
            <p className="display-label text-[50px] text-[var(--accent)]">JOGJA</p>
            <p className="mt-2 text-[14px]">Mulai dari Rp350.000 / 12 jam</p>
          </div>
          <div className="flex max-w-[450px] items-end gap-8">
            <p className="max-w-[220px] text-[14px] text-[var(--muted)]">
              Sewa mobil di Jogja untuk wisata, bisnis, bandara, dan perjalanan luar kota.
            </p>
            <ArrowLink href="#armada">Lihat Armada</ArrowLink>
            <ArrowLink href="#ketersediaan" dark>Booking</ArrowLink>
          </div>
        </Entrance>
      </div>
    </section>
  );
}
