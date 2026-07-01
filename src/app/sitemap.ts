import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/armada", "/paket", "/syarat", "/faq", "/kontak", "/privacy"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
