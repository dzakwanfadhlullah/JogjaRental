import type { Metadata, Viewport } from "next";
import { Archivo_Black, Inter_Tight } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from "@/data/site";
import "./globals.css";

const displayFont = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Rental Mobil Jogja | Jogja Rental",
    template: "%s | Jogja Rental",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: "Rental Mobil Jogja | Jogja Rental",
    description: siteConfig.description,
    images: [{ url: "/images/jogja-rental/og-image.jpg", width: 1200, height: 630, alt: "Jogja Rental" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rental Mobil Jogja | Jogja Rental",
    description: siteConfig.description,
    images: ["/images/jogja-rental/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f8f6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
