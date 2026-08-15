import Link from "next/link";
import { fleets } from "@/data/fleet";
import { getLeads } from "@/server/leads/repository";

export default async function AdminDashboard() {
  const leads = await getLeads();
  const today = new Date().toISOString().slice(0, 10);
  const cards = [
    ["Lead Baru", leads.filter((lead) => lead.status === "new").length],
    ["Lead Hari Ini", leads.filter((lead) => lead.createdAt.startsWith(today)).length],
    ["Booking Confirmed", leads.filter((lead) => lead.status === "confirmed").length],
    ["Armada Published", fleets.length],
  ];
  return (
    <>
      <h1 className="text-[36px] tracking-[-0.05em] sm:text-[42px]">Dashboard</h1>
      <div className="mt-10 grid gap-3 md:grid-cols-4">
        {cards.map(([label, value]) => <div key={label} className="border border-[var(--line)] bg-white p-5"><p className="text-[12px] text-[var(--muted)]">{label}</p><p className="mt-8 text-[38px]">{value}</p></div>)}
      </div>
      <div className="mt-12 flex items-center justify-between"><h2 className="text-[24px]">Lead terbaru</h2><Link href="/admin/leads" className="text-[12px]">Lihat semua →</Link></div>
      <LeadTable leads={leads.slice(0, 8)} />
    </>
  );
}

function LeadTable({ leads }: { leads: Awaited<ReturnType<typeof getLeads>> }) {
  return (
    <div className="mt-4 overflow-x-auto border border-[var(--line)] bg-white">
      <table className="w-full min-w-[680px] border-collapse text-left text-[12px]">
        <thead><tr className="border-b border-[var(--line)] text-[var(--muted)]">{["Kode", "Nama", "Mobil", "Tanggal", "Status", "WhatsApp"].map((item) => <th key={item} className="p-4 font-normal">{item}</th>)}</tr></thead>
        <tbody>{leads.length ? leads.map((lead) => <tr key={lead.id} className="border-b border-[var(--line)] last:border-0"><td className="p-4">{lead.leadCode}</td><td className="p-4">{lead.name}</td><td className="p-4">{lead.car}</td><td className="p-4">{lead.rentalDate}</td><td className="p-4">{lead.status}</td><td className="p-4"><a href={`https://wa.me/${lead.whatsapp}`} target="_blank" rel="noreferrer">Hubungi →</a></td></tr>) : <tr><td colSpan={6} className="p-8 text-center text-[var(--muted)]">Belum ada lead.</td></tr>}</tbody>
      </table>
    </div>
  );
}

export { LeadTable };
