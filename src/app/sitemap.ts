import type { MetadataRoute } from "next";
import { AREA_PUBLIK } from "@/lib/area-publik";
import { SITUS } from "@/lib/situs";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITUS}/` }, ...AREA_PUBLIK.map((a) => ({ url: `${SITUS}/area/${a.alamat}` }))];
}
