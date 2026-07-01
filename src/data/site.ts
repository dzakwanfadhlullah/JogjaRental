export const siteConfig = {
  name: "Jogja Rental",
  shortName: "JR",
  description:
    "Sewa mobil di Jogja untuk wisata, bisnis, bandara, dan perjalanan luar kota.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "id_ID",
  location: "Yogyakarta, Indonesia",
  email: process.env.ADMIN_EMAIL ?? "halo@jogjarental.id",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "6281234567890",
} as const;
