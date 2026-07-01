import type { Metadata } from "next";
import { SimplePage } from "@/components/layout/SimplePage";
import { faqs } from "@/data/faq";
export const metadata: Metadata = { title: "FAQ Rental Mobil Jogja", description: "Jawaban singkat tentang unit, driver, harga, dan area layanan Jogja Rental." };
export default function Page() { return <SimplePage eyebrow="FAQ" title="Hal yang biasa ditanyakan sebelum booking." intro="Jika detail perjalanan Anda berbeda, admin dapat membantu melalui WhatsApp."><div className="divide-y divide-[var(--line)] border-t border-[var(--line)]">{faqs.map((item) => <details key={item.question} className="group py-7"><summary className="flex cursor-pointer list-none justify-between text-[22px] tracking-[-0.03em]">{item.question}<span className="group-open:rotate-45">+</span></summary><p className="mt-5 max-w-[620px] text-[var(--muted)]">{item.answer}</p></details>)}</div></SimplePage>; }
