import Link from "next/link";
import { footerGroups } from "@/data/footer";

export function Footer() {
  return (
    <footer className="section-border grid min-h-[358px] grid-cols-2 gap-x-6 gap-y-12 px-[var(--page-gutter)] py-14 md:grid-cols-[1.6fr_repeat(4,1fr)] md:gap-12 md:py-[68px]">
      <div className="col-span-2 flex flex-row items-end justify-between md:col-span-1 md:flex-col md:items-start">
        <Link href="/" className="display-label text-[48px]" aria-label="Jogja Rental">JR</Link>
        <p className="text-right text-[12px] md:mt-12 md:text-left">© Jogja Rental<br />Yogyakarta, Indonesia</p>
      </div>
      {footerGroups.map((group) => (
        <div key={group.title}>
          <h2 className="font-medium">{group.title}</h2>
          <ul className="mt-5 space-y-1 text-[12px] text-[var(--muted)]">
            {group.links.map((link) => (
              <li key={`${group.title}-${link.label}`}><Link href={link.href} className="hover:text-[var(--text)]">{link.label}</Link></li>
            ))}
          </ul>
        </div>
      ))}
    </footer>
  );
}
