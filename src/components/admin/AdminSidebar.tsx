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
    <aside className="border-r border-[var(--line)] bg-white p-6">
      <Link href="/admin" className="display-label text-[36px]">JR</Link>
      <nav className="mt-12 space-y-1" aria-label="Admin">
        {items.map(([label, href]) => <Link key={href} href={href} className="block px-3 py-2 text-[13px] hover:bg-[var(--bg)]">{label}</Link>)}
      </nav>
      <form action="/api/admin/logout" method="post" className="mt-12">
        <button className="px-3 py-2 text-[12px] text-[var(--muted)]">Logout</button>
      </form>
    </aside>
  );
}
