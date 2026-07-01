import Link from "next/link";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar({ className }: { className?: string }) {
  return (
    <nav
      aria-label="Navigasi utama"
      className={cn(
        "flex w-full items-center justify-end gap-x-3 text-[13px] font-medium md:w-auto md:gap-x-[18px] md:text-[12px]",
        className,
      )}
    >
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="flex min-h-8 items-center justify-center border-b border-transparent text-center transition-colors hover:border-[var(--text)] md:min-h-0 md:py-2"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
