import type { Fleet } from "@/types/content";

export const fleets: Fleet[] = [
  {
    id: "avanza",
    name: "AVANZA",
    slug: "avanza",
    price: "Mulai Rp350.000",
    specs: [
      { label: "Durasi", value: "12/24 jam" },
      { label: "Seat", value: "6–7 orang" },
      { label: "Driver", value: "Opsional" },
      { label: "Tujuan", value: "Dalam kota" },
    ],
    caption: "Pilihan hemat untuk keluarga kecil dan perjalanan santai di Jogja.",
    image: "/images/jogja-rental/avanza-side.png",
    imageAlt: "Toyota Avanza untuk sewa mobil di Jogja",
  },
  {
    id: "innova",
    name: "INNOVA",
    slug: "innova",
    price: "Mulai Rp550.000",
    specs: [
      { label: "Durasi", value: "12/24 jam" },
      { label: "Seat", value: "6–7 orang" },
      { label: "Driver", value: "Tersedia" },
      { label: "Tujuan", value: "Jogja & luar kota" },
    ],
    caption: "Lebih lega, nyaman, dan cocok untuk perjalanan keluarga atau bisnis.",
    image: "/images/jogja-rental/innova-side.png",
    imageAlt: "Toyota Innova untuk rental mobil keluarga dan bisnis di Jogja",
  },
];
