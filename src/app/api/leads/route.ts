import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validations/booking";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { createLead } from "@/server/leads/repository";
import { notifyNewLead } from "@/server/email/resend";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Format permintaan tidak valid." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const errors = Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0]), issue.message]));
    return NextResponse.json({ message: "Periksa kembali detail perjalanan.", errors }, { status: 422 });
  }
  if (parsed.data.website) {
    return NextResponse.json({ message: "Permintaan ditolak." }, { status: 400 });
  }

  try {
    const lead = await createLead(parsed.data);
    await notifyNewLead(lead).catch((error) => console.error("Lead notification failed", error));
    return NextResponse.json({
      ok: true,
      leadCode: lead.leadCode,
      whatsappUrl: createWhatsAppUrl(parsed.data, lead.leadCode),
    }, { status: 201 });
  } catch (error) {
    console.error("Lead creation failed", error);
    return NextResponse.json({ message: "Form belum dapat disimpan. Silakan hubungi admin melalui halaman Kontak." }, { status: 500 });
  }
}
