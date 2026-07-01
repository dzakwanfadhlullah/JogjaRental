import Image from "next/image";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";

export function BookingSection() {
  return (
    <section className="section-border grid min-h-[837px] gap-12 px-[var(--page-gutter)] py-[88px] md:grid-cols-2 md:gap-14" aria-labelledby="booking-heading">
      <div className="relative min-h-[360px] overflow-hidden sm:min-h-[440px] md:min-h-[500px]">
        <Image src="/images/jogja-rental/booking-office.jpg" alt="Area operasional Jogja Rental dengan armada siap digunakan" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
      <Reveal className="flex flex-col justify-center">
        <h2 id="booking-heading" className="editorial-heading max-w-[590px]">Booking mobil di Jogja</h2>
        <p className="mt-10 max-w-[540px] text-[18px] leading-[1.3] text-[var(--muted)]">
          Admin kami membantu cek unit, durasi, titik jemput, dan estimasi biaya sebelum perjalanan dimulai.
        </p>
        <div className="mt-12 border border-[var(--line)] p-5 sm:p-6 md:mt-20">
          <p className="text-[12px] text-[var(--muted)]">Area layanan</p>
          <p className="mt-3 text-[17px] leading-[1.3] sm:text-[20px] sm:leading-[1.25]">
            Jogja, Sleman, Bantul, Kulon Progo, Gunungkidul.<br />
            Bandara YIA, Stasiun Tugu, Malioboro, hotel, rumah, dan kantor.
          </p>
        </div>
        <ArrowLink href="#ketersediaan" className="mt-4 w-full">Booking via WhatsApp</ArrowLink>
      </Reveal>
    </section>
  );
}
