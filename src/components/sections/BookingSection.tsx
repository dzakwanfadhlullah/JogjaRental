import Image from "next/image";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";

export function BookingSection() {
  return (
    <section className="section-border" aria-labelledby="booking-heading">
      <div className="flex min-h-[980px] items-end px-5 py-20 md:hidden">
        <Reveal className="w-full">
          <h2 id="booking-heading" className="editorial-heading max-w-[350px]">Booking mobil di Jogja</h2>
          <p className="mt-7 max-w-[355px] text-[15px] leading-[1.45] text-[var(--muted)]">
            Admin kami membantu cek unit, durasi, titik jemput, dan estimasi biaya sebelum perjalanan dimulai.
          </p>
          <div className="mt-10 grid min-h-[142px] grid-cols-[1fr_1.35fr] border border-[var(--line)]">
            <div className="flex flex-col items-center justify-center border-r border-[var(--line)]">
              <span className="h-3 w-3 bg-[var(--accent)]" aria-hidden="true" />
              <p className="mt-3 text-center text-[11px] text-[var(--muted)]">AREA<br />LAYANAN</p>
            </div>
            <div className="flex items-center px-5">
              <p className="text-[15px] leading-[1.2]">
                Jogja, Sleman,<br />Bantul, YIA,<br />Stasiun Tugu
              </p>
            </div>
          </div>
          <ArrowLink href="#ketersediaan" className="mt-5 w-full">Booking via WhatsApp</ArrowLink>
        </Reveal>
      </div>

      <div className="hidden min-h-[837px] grid-cols-2 gap-14 px-[var(--page-gutter)] py-[88px] md:grid">
        <div className="relative min-h-[500px] overflow-hidden">
          <Image
            src="/images/jogja-rental/booking-office.jpg"
            alt="Area operasional Jogja Rental dengan armada siap digunakan"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
        <Reveal className="flex flex-col justify-center">
          <h2 className="editorial-heading max-w-[590px]">Booking mobil di Jogja</h2>
          <p className="mt-10 max-w-[540px] text-[18px] leading-[1.3] text-[var(--muted)]">
            Admin kami membantu cek unit, durasi, titik jemput, dan estimasi biaya sebelum perjalanan dimulai.
          </p>
          <div className="mt-20 border border-[var(--line)] p-6">
            <p className="text-[12px] text-[var(--muted)]">Area layanan</p>
            <p className="mt-3 text-[20px] leading-[1.25]">
              Jogja, Sleman, Bantul, Kulon Progo, Gunungkidul.<br />
              Bandara YIA, Stasiun Tugu, Malioboro, hotel, rumah, dan kantor.
            </p>
          </div>
          <ArrowLink href="#ketersediaan" className="mt-4 w-full">Booking via WhatsApp</ArrowLink>
        </Reveal>
      </div>
    </section>
  );
}
