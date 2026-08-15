import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function SimplePage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="page-shell">
      <header className="border-b border-[var(--line)] px-[var(--page-gutter)] py-5 md:py-7">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <Link href="/" className="display-label text-[32px]">JR</Link>
          <Navbar className="md:justify-end" />
        </div>
      </header>
      <main>
        <section className="min-h-[430px] px-[var(--page-gutter)] py-16 md:min-h-[520px] md:py-24">
          <p className="text-[12px] text-[var(--accent)]">{eyebrow}</p>
          <h1 className="editorial-heading mt-8 max-w-[1050px]">{title}</h1>
          <p className="mt-7 max-w-[600px] text-[16px] leading-[1.5] text-[var(--muted)] md:mt-10 md:text-[18px]">{intro}</p>
        </section>
        <section className="border-t border-[var(--line)] px-[var(--page-gutter)] py-14 md:py-20">{children}</section>
      </main>
      <Footer />
    </div>
  );
}
