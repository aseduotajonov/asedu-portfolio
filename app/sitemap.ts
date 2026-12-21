import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/book", "/cv"].map((path) => ({ url: `${SITE_URL}${path === "/" ? "/" : path}` }));
}
