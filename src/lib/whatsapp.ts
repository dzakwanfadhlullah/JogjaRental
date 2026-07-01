import type { BookingFormValues } from "@/types/forms";
import { siteConfig } from "@/data/site";

export function normalizeWhatsapp(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

export function createWhatsAppMessage(values: BookingFormValues, leadCode?: string) {
  return [
    "Halo Admin Jogja Rental, saya ingin cek ketersediaan mobil.",
    "",
    leadCode ? `Kode lead: ${leadCode}` : "",
    `Nama: ${values.name}`,
    `Nomor WhatsApp: ${values.whatsapp}`,
    `Tanggal sewa: ${values.rentalDate}`,
    `Tujuan: ${values.destination}`,
    `Pilihan mobil: ${values.car}`,
    "",
    "Mohon bantu cek unit dan estimasi biayanya.",
  ].filter(Boolean).join("\n");
}

export function createWhatsAppUrl(values: BookingFormValues, leadCode?: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(createWhatsAppMessage(values, leadCode))}`;
}
