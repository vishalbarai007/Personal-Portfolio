import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO_CONFIG.title,
    short_name: SEO_CONFIG.personName,
    description: SEO_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#050507",
    theme_color: "#050507",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
