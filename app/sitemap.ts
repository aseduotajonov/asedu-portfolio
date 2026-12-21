import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/quick", "/cv"].map((path) => ({ url: `${SITE_URL}${path === "/" ? "/" : path}` }));
}
