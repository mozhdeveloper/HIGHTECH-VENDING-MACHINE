import type { MetadataRoute } from "next";
import { MACHINES } from "@/data/machines";
import { SITE } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/machines", ...MACHINES.map((m) => `/machines/${m.slug}`)].map((path) => ({ url: SITE.url + path }));
}
