import { siteConfig } from "@/data/site";

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["AutoRental", "LocalBusiness"],
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  areaServed: ["Yogyakarta", "Sleman", "Bantul", "Kulon Progo", "Gunungkidul"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Yogyakarta",
    addressRegion: "DI Yogyakarta",
    addressCountry: "ID",
  },
  telephone: `+${siteConfig.whatsapp}`,
  image: `${siteConfig.url}/images/jogja-rental/og-image.jpg`,
  priceRange: "Rp350.000+",
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: "id-ID",
};
