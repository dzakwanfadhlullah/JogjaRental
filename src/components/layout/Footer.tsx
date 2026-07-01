import Link from "next/link";
import { footerGroups } from "@/data/footer";

export function Footer() {
  const connect = footerGroups[0];
  const explore = footerGroups[1];
  const services = footerGroups[2];
  const legal = footerGroups[3];

  return (
    <footer className="section-border">
      <div className="flex min-h-[446px] flex-col px-5 py-10 md:hidden">
        <div className="grid grid-cols-3 gap-5">
          <FooterColumn group={connect} />
          <FooterColumn group={explore} />
          <div>
            <FooterColumn group={services} compact />
            <div className="mt-5"><FooterColumn group={legal} /></div>
          </div>
        </div>
        <div className="mt-auto flex flex-col items-center gap-5 pt-10 text-center">
          <Link href="/" className="display-label text-[48px]" aria-label="Jogja Rental">JR</Link>
          <p className="text-[11px] leading-[1.35]">© Jogja Rental<br />Yogyakarta, Indonesia</p>
        </div>
      </div>

      <div className="hidden min-h-[358px] grid-cols-[1.6fr_repeat(4,1fr)] gap-12 px-[var(--page-gutter)] py-[68px] md:grid">
        <div className="flex flex-col items-start justify-between">
          <Link href="/" className="display-label text-[48px]" aria-label="Jogja Rental">JR</Link>
          <p className="mt-12 text-left text-[12px]">© Jogja Rental<br />Yogyakarta, Indonesia</p>
        </div>
        {footerGroups.map((group) => <FooterColumn key={group.title} group={group} desktop />)}
      </div>
    </footer>
  );
}

function FooterColumn({
  group,
  compact = false,
  desktop = false,
}: {
  group: (typeof footerGroups)[number];
  compact?: boolean;
  desktop?: boolean;
}) {
  return (
    <div>
      <h2 className={desktop ? "font-medium" : "text-[13px] font-medium"}>{group.title}</h2>
      <ul className={`${compact ? "mt-3" : "mt-4"} text-[11px] leading-[1.45] text-[var(--muted)] ${desktop ? "md:mt-5 md:text-[12px]" : ""}`}>
        {group.links.map((link) => (
          <li key={`${group.title}-${link.label}`}>
            <Link href={link.href} className="block py-0.5 hover:text-[var(--text)]">{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
