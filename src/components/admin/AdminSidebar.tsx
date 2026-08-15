import Link from "next/link";

const items = [
  ["Dashboard", "/admin"],
  ["Leads Booking", "/admin/leads"],
  ["Armada", "/admin/armada"],
  ["Paket Harga", "/admin/paket"],
  ["Area Layanan", "/admin/area-layanan"],
  ["Testimoni", "/admin/testimoni"],
];

export function AdminSidebar() {
  return (
    <aside className="border-b border-[var(--line)] bg-white p-5 md:border-b-0 md:border-r md:p-6">
      <div className="flex items-center justify-between md:block">
        <Link href="/admin" className="display-label text-[36px]">JR</Link>
        <form action="/api/admin/logout" method="post" className="md:hidden">
          <button className="min-h-10 px-3 text-[12px] text-[var(--muted)]">Logout</button>
        </form>
      </div>
      <nav className="no-scrollbar -mx-5 mt-5 flex gap-1 overflow-x-auto px-5 pb-1 md:mx-0 md:mt-12 md:block md:space-y-1 md:overflow-visible md:px-0 md:pb-0" aria-label="Admin">
        {items.map(([label, href]) => <Link key={href} href={href} className="block shrink-0 whitespace-nowrap px-3 py-2 text-[13px] hover:bg-[var(--bg)]">{label}</Link>)}
      </nav>
      <form action="/api/admin/logout" method="post" className="mt-12 hidden md:block">
        <button className="px-3 py-2 text-[12px] text-[var(--muted)]">Logout</button>
      </form>
    </aside>
  );
}
