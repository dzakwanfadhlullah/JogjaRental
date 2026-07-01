import { Resend } from "resend";
import type { BookingLead } from "@/types/forms";

export async function notifyNewLead(lead: BookingLead) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_EMAIL;
  if (!key || !to) return { skipped: true };

  const resend = new Resend(key);
  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL ?? "Jogja Rental <booking@resend.dev>",
    to,
    subject: `Lead baru ${lead.leadCode} — ${lead.car}`,
    text: [
      `Nama: ${lead.name}`,
      `WhatsApp: ${lead.whatsapp}`,
      `Tanggal: ${lead.rentalDate}`,
      `Mobil: ${lead.car}`,
      `Tujuan: ${lead.destination}`,
    ].join("\n"),
  });
  return { skipped: false };
}
