import Image from "next/image";
import Link from "next/link";
import type { Fleet } from "@/types/content";
import { ArrowLink } from "@/components/ui/ArrowLink";

export function FleetCard({ fleet }: { fleet: Fleet }) {
  return (
    <article className="group relative flex min-h-[560px] flex-col px-5 pb-8 pt-6 sm:min-h-[520px] md:min-h-[761px] md:h-auto md:justify-between md:p-[var(--page-gutter)]">
      <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start md:gap-8">
        <div className="min-w-0">
          <h3 className="display-label break-words text-[32px] sm:text-[34px] md:text-[64px]">{fleet.name}</h3>
          <p className="mt-1 whitespace-nowrap text-[13px] md:mt-2 md:text-[14px]">{fleet.price}</p>
        </div>
        <dl className="grid w-full grid-cols-[minmax(88px,1fr)_minmax(0,1.35fr)] content-start gap-x-4 text-[12px] leading-[1.45] sm:w-auto sm:min-w-[145px] sm:grid-cols-[1fr_auto] sm:text-[11px] md:min-w-[170px] md:gap-x-5 md:text-[12px] md:leading-[1.35]">
          {fleet.specs.map((spec) => (
            <div key={spec.label} className="contents">
              <dt className="text-[var(--muted)]">{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative my-5 h-[190px] w-full sm:my-3 sm:h-[215px] md:my-6 md:h-[390px]">
        <Image src={fleet.image} alt={fleet.imageAlt} fill sizes="(max-width: 767px) 90vw, 50vw" className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.018]" />
      </div>

      <div className="mt-auto flex flex-col items-stretch gap-5 text-left sm:items-center sm:text-center md:flex-row md:items-end md:justify-between md:gap-5 md:text-left">
        <p className="max-w-[330px] text-[13px] text-[var(--muted)] md:text-[14px]">{fleet.caption}</p>
        <div className="grid grid-cols-[auto_minmax(120px,1fr)] items-center gap-4 sm:flex sm:justify-center sm:gap-5">
          <Link href={`/armada#${fleet.slug}`} className="flex min-h-10 items-center text-[13px] font-medium hover:opacity-60 md:min-h-0 md:text-[12px]">Learn More</Link>
          <ArrowLink href="#ketersediaan" className="min-h-10 px-4 md:min-h-[42px]">Order</ArrowLink>
        </div>
      </div>
    </article>
  );
}
