import type { MetadataRoute } from "next";
import { record, siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/cv", "/shipped", ...record.artifacts.map((a) => `/work/${a.name}`)].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
