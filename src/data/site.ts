const deploymentHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (deploymentHost ? `https://${deploymentHost}` : "http://localhost:3000");

export const siteConfig = {
  name: "Jogja Rental",
  shortName: "JR",
  description:
    "Sewa mobil di Jogja untuk wisata, bisnis, bandara, dan perjalanan luar kota.",
  url: siteUrl.replace(/\/$/, ""),
  locale: "id_ID",
  location: "Yogyakarta, Indonesia",
  email: process.env.ADMIN_EMAIL ?? "halo@jogjarental.id",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "6281234567890",
} as const;
