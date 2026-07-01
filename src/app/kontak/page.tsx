import type { Metadata } from "next";
import { SimplePage } from "@/components/layout/SimplePage";
import { AvailabilityForm } from "@/components/ui/AvailabilityForm";
export const metadata: Metadata = { title: "Kontak dan Booking", description: "Hubungi Jogja Rental untuk cek armada, titik jemput, dan estimasi biaya." };
export default function Page() { return <SimplePage eyebrow="KONTAK" title="Mulai dari detail perjalananmu." intro="Kirim tanggal, tujuan, dan pilihan mobil. Admin akan mengecek unit sebelum booking dikonfirmasi."><div className="mx-auto max-w-[690px] bg-[#f3f3f1] p-8 md:p-12"><AvailabilityForm /></div></SimplePage>; }
