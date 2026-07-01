import { getLeads } from "@/server/leads/repository";
import { LeadTable } from "../page";

export default async function LeadsPage() {
  const leads = await getLeads();
  return <><h1 className="text-[42px] tracking-[-0.05em]">Leads Booking</h1><p className="mt-2 text-[var(--muted)]">{leads.length} lead tersimpan.</p><LeadTable leads={leads} /></>;
}
