import Link from "next/link";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar({ className }: { className?: string }) {
  return (
    <nav
      aria-label="Navigasi utama"
      className={cn(
        "flex flex-wrap items-center justify-end gap-x-3 gap-y-0.5 text-[11px] font-medium sm:text-[12px] md:gap-x-[18px]",
        className,
      )}
    >
      {navigation.map((item) => (
        <Link key={item.href} href={item.href} className="border-b border-transparent py-2 transition-colors hover:border-[var(--text)]">
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
