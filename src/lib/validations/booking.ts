import { z } from "zod";

const whatsappPattern = /^(?:\+?62|0)[0-9]{8,14}$/;

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "Nama perlu diisi.").max(100),
  whatsapp: z.string().trim().regex(whatsappPattern, "Gunakan nomor WhatsApp Indonesia yang valid."),
  rentalDate: z.string().refine((value) => !Number.isNaN(Date.parse(value)), "Pilih tanggal sewa."),
  destination: z.string().trim().min(2, "Tujuan perjalanan perlu diisi.").max(300),
  car: z.enum(["Avanza", "Innova", "Hiace", "Alphard", "Belum tahu"]),
  website: z.string().max(0).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
