import type { Metadata } from "next";
import { SimplePage } from "@/components/layout/SimplePage";
export const metadata: Metadata = { title: "Kebijakan Privasi", robots: { index: true, follow: true } };
export default function Page() { return <SimplePage eyebrow="LEGAL" title="Kebijakan privasi." intro="Kami hanya menggunakan detail yang Anda kirim untuk merespons kebutuhan rental dan operasional terkait."><div className="max-w-[720px] space-y-6 text-[var(--muted)]"><p>Data formulir dapat mencakup nama, nomor WhatsApp, tanggal sewa, tujuan, dan pilihan mobil.</p><p>Data tidak dijual kepada pihak lain. Akses admin dibatasi dan data disimpan sesuai kebutuhan operasional.</p><p>Anda dapat meminta koreksi atau penghapusan data melalui halaman Kontak.</p></div></SimplePage>; }
