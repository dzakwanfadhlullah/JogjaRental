import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Jogja Rental", short_name: "JR", description: "Rental mobil Jogja", start_url: "/", display: "standalone", background_color: "#f8f8f6", theme_color: "#f8f8f6" };
}
