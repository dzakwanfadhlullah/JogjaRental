import Link from "next/link";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar({ className }: { className?: string }) {
  return (
    <nav
      aria-label="Navigasi utama"
      className={cn(
        "grid w-full grid-cols-5 items-center gap-x-1 text-[12px] font-medium md:flex md:w-auto md:justify-end md:gap-x-[18px] md:text-[12px]",
        className,
      )}
    >
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="flex min-h-10 min-w-0 items-center justify-center border-b border-transparent px-1 text-center transition-colors hover:border-[var(--text)] md:min-h-0 md:px-0 md:py-2"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
