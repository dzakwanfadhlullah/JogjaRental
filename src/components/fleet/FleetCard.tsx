import Image from "next/image";
import Link from "next/link";
import type { Fleet } from "@/types/content";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function FleetCard({ fleet }: { fleet: Fleet }) {
  return (
    <article className="relative flex min-h-[761px] flex-col justify-between p-[var(--page-gutter)]">
      <div className="flex flex-col gap-8 sm:flex-row sm:justify-between sm:gap-5">
        <div>
          <h3 className="display-label text-[52px] md:text-[64px]">{fleet.name}</h3>
          <p className="mt-2">{fleet.price}</p>
        </div>
        <dl className="grid w-full grid-cols-[1fr_auto] content-start gap-x-5 text-[12px] leading-[1.55] sm:w-auto sm:min-w-[170px] sm:leading-[1.35]">
          {fleet.specs.map((spec) => (
            <div key={spec.label} className="contents">
              <dt className="text-[var(--muted)]">{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative my-6 h-[260px] sm:h-[320px] md:h-[390px]">
        <Image src={fleet.image} alt={fleet.imageAlt} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
      </div>
      <div className="flex flex-col items-stretch gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
        <p className="max-w-[330px] text-[var(--muted)]">{fleet.caption}</p>
        <div className="flex items-center justify-between gap-4 sm:justify-start sm:gap-6">
          <Link href={`/armada#${fleet.slug}`} className="text-[12px] font-medium hover:opacity-60">Learn More</Link>
          <ArrowLink href="#ketersediaan">Order</ArrowLink>
        </div>
      </div>
    </article>
  );
}
