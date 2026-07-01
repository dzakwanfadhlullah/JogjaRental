import type { Metadata } from "next";
import { SimplePage } from "@/components/layout/SimplePage";
import { packages } from "@/data/packages";
export const metadata: Metadata = { title: "Paket Rental Mobil Jogja", description: "Paket rental mobil dalam kota, Bandara YIA, dan perjalanan luar kota." };
export default function Page() { return <SimplePage eyebrow="PAKET" title="Pilih bentuk perjalanan, bukan promo yang membingungkan." intro="Durasi dan biaya akhir disesuaikan dengan unit, jadwal, titik jemput, dan rute."><div className="grid md:grid-cols-3">{packages.map((item) => <article key={item.name} className="min-h-[300px] border border-[var(--line)] p-8"><p className="text-[12px] text-[var(--muted)]">{item.duration}</p><h2 className="mt-16 text-[34px] tracking-[-0.05em]">{item.name}</h2><p className="mt-6 text-[var(--muted)]">{item.description}</p></article>)}</div></SimplePage>; }
