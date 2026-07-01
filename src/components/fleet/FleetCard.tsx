import Image from "next/image";
import Link from "next/link";
import type { Fleet } from "@/types/content";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function FleetCard({ fleet }: { fleet: Fleet }) {
  return (
    <article className="relative flex h-[493px] flex-col px-5 pb-8 pt-5 md:min-h-[761px] md:h-auto md:justify-between md:p-[var(--page-gutter)]">
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0">
          <h3 className="display-label text-[34px] md:text-[64px]">{fleet.name}</h3>
          <p className="mt-1 whitespace-nowrap text-[13px] md:mt-2 md:text-[14px]">{fleet.price}</p>
        </div>
        <dl className="grid min-w-[145px] grid-cols-[1fr_auto] content-start gap-x-3 text-[11px] leading-[1.4] md:min-w-[170px] md:gap-x-5 md:text-[12px] md:leading-[1.35]">
          {fleet.specs.map((spec) => (
            <div key={spec.label} className="contents">
              <dt className="text-[var(--muted)]">{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative my-3 h-[215px] w-full md:my-6 md:h-[390px]">
        <Image src={fleet.image} alt={fleet.imageAlt} fill sizes="(max-width: 767px) 90vw, 50vw" className="object-contain" />
      </div>

      <div className="flex flex-col items-center gap-5 text-center md:flex-row md:items-end md:justify-between md:gap-5 md:text-left">
        <p className="max-w-[330px] text-[13px] text-[var(--muted)] md:text-[14px]">{fleet.caption}</p>
        <div className="flex items-center justify-center gap-5">
          <Link href={`/armada#${fleet.slug}`} className="flex min-h-10 items-center text-[13px] font-medium hover:opacity-60 md:min-h-0 md:text-[12px]">Learn More</Link>
          <ArrowLink href="#ketersediaan" className="min-h-10 px-4 md:min-h-[42px]">Order</ArrowLink>
        </div>
      </div>
    </article>
  );
}
