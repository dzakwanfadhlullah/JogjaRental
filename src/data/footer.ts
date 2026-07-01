import type { FooterGroup } from "@/types/content";

export const footerGroups: FooterGroup[] = [
  {
    title: "Connect",
    links: [
      { label: "WhatsApp", href: "/kontak" },
      { label: "Instagram", href: "#" },
      { label: "TikTok", href: "#" },
      { label: "Google Maps", href: "#" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Armada", href: "/armada" },
      { label: "Paket", href: "/paket" },
      { label: "Syarat", href: "/syarat" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Lepas Kunci", href: "/paket" },
      { label: "Dengan Driver", href: "/paket" },
      { label: "Airport Transfer", href: "/paket" },
      { label: "Luar Kota", href: "/paket" },
      { label: "Wedding Car", href: "/paket" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/syarat" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];
