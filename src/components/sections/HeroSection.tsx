import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function HeroSection() {
  return (
    <section className="relative h-[738px] overflow-hidden md:min-h-[826px]" aria-labelledby="hero-heading">
      <div className="relative h-full px-5 pt-6 md:hidden">
        <h1 id="hero-heading" className="display-wordmark relative z-10 whitespace-nowrap">
          Jogja Rental
        </h1>
        <div className="relative z-20 mt-1">
          <Navbar />
        </div>

        <div className="pointer-events-none absolute inset-x-[-18%] bottom-[126px] top-[92px]">
          <Image
            src="/images/jogja-rental/hero-car.png"
            alt="Mobil rental bersih untuk perjalanan di Jogja"
            fill
            priority
            sizes="136vw"
            className="object-contain object-center"
          />
        </div>

        <div className="absolute inset-x-5 bottom-[40px] z-20 flex items-end justify-between gap-4">
          <div>
            <p className="display-label text-[34px] text-[var(--accent)]">JOGJA</p>
            <p className="mt-1 text-[13px]">Mulai dari Rp350.000 / 12 jam</p>
          </div>
          <ArrowLink href="#ketersediaan" className="min-w-[112px]">Booking</ArrowLink>
        </div>
      </div>

      <div className="relative hidden h-full px-[var(--page-gutter)] pb-12 pt-7 md:block">
        <h1 className="display-wordmark relative z-10 whitespace-nowrap">Jogja Rental</h1>
        <div className="relative z-20 mt-5"><Navbar /></div>
        <div className="pointer-events-none absolute inset-x-[8%] bottom-[80px] top-[145px]">
          <Image
            src="/images/jogja-rental/hero-car.png"
            alt=""
            fill
            priority
            sizes="80vw"
            className="object-contain object-center"
          />
        </div>
        <div className="absolute inset-x-[var(--page-gutter)] bottom-12 z-20 flex items-end justify-between gap-8">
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
        </div>
      </div>
    </section>
  );
}
