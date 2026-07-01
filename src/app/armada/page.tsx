import type { Metadata } from "next";
import Image from "next/image";
import { fleets } from "@/data/fleet";
import { SimplePage } from "@/components/layout/SimplePage";

export const metadata: Metadata = { title: "Armada Rental Mobil Jogja", description: "Pilihan armada Jogja Rental untuk perjalanan dalam kota, bandara, keluarga, dan bisnis." };
export default function Page() {
  return <SimplePage eyebrow="ARMADA" title="Mobil yang rapi untuk perjalanan yang jelas." intro="Pilih unit berdasarkan jumlah penumpang, durasi, dan arah perjalanan. Admin akan membantu memastikan kecocokannya."><div className="grid md:grid-cols-2">{fleets.map((fleet) => <article id={fleet.slug} key={fleet.id} className="border border-[var(--line)] p-8"><h2 className="display-label text-[58px]">{fleet.name}</h2><p className="mt-2">{fleet.price}</p><div className="relative my-8 h-[300px]"><Image src={fleet.image} alt={fleet.imageAlt} fill className="object-contain" /></div><p className="max-w-[400px] text-[var(--muted)]">{fleet.caption}</p></article>)}</div></SimplePage>;
}
