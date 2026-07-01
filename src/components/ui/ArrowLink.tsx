import Link from "next/link";
import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
};

export function ArrowLink({ href, children, className, dark = false }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={cn("button-arrow", dark && "bg-[var(--text)] text-white hover:bg-transparent hover:text-[var(--text)]", className)}
    >
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
